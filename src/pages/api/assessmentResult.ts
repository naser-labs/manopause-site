import type { APIRoute } from 'astro';

import questionsData from '../../rules/questions.json';
import thresholdsData from '../../rules/thresholds.json';
import themesData from '../../rules/themes.json';

interface Question {
  id: string;
  text: string;
  weight: number;
  scaleMax?: number;
  themeId: string;
  redFlag?: boolean;
}

interface Section {
  id: string;
  label: string;
  questions: Question[];
}

interface GuidanceBand {
  summaryText: string;
  actions: { title: string; body: string; timeHorizon: string }[];
  resources: { label: string; url: string }[];
}

interface GuidanceTemplate {
  themeId: string;
  displayName: string;
  severityBands: {
    low: GuidanceBand;
    moderate: GuidanceBand;
    high: GuidanceBand;
  };
}

interface ThemeDefinition {
  id: string;
  displayName: string;
  guidance: string;
}

interface ScoreBreakdown {
  themeScores: Record<string, number>;
  sectionScores: Record<string, number>;
  totalScore: number;
  redFlag: boolean;
}

interface ResultPayload {
  summaryHeadline: string;
  summaryBody: string;
  severityLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  topThemes: {
    themeId: string;
    displayName: string;
    severityBand: 'low' | 'moderate' | 'high';
    score: number;
    summaryText: string;
  }[];
  nextSteps: { title: string; body: string; timeHorizon: string }[];
  resources: { label: string; url: string }[];
  disclaimer: string;
}

const sections = (questionsData as unknown as { sections: Section[] }).sections;
const thresholds = thresholdsData as unknown as {
  overall: Record<string, { min: number; max: number }>;
  theme: Record<string, { min: number; max: number }>;
  topThemesCount: number;
  redFlag: { responseAtOrAbove: number; overrideThemeId: string };
  weights: { defaultScaleMax: number };
};
const themes = (themesData as unknown as { themes: ThemeDefinition[] }).themes;

async function loadGuidance(themeId: string): Promise<GuidanceTemplate | null> {
  const entry = themes.find((t) => t.id === themeId);
  if (!entry) return null;
  const module = await import(`../../content/guidance/${entry.guidance}`);
  return (module as any).default || (module as any);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function toBand(score: number, bands: Record<string, { min: number; max: number }>): 'low' | 'moderate' | 'high' | 'critical' {
  if (bands.critical && score >= bands.critical.min && score <= bands.critical.max) return 'critical';
  if (score >= bands.high.min && score <= bands.high.max) return 'high';
  if (score >= bands.moderate.min && score <= bands.moderate.max) return 'moderate';
  return 'low';
}

function computeScores(responses: Record<string, number>): ScoreBreakdown {
  const themeScores: Record<string, number> = {};
  const sectionScores: Record<string, number> = {};
  let totalScore = 0;
  let redFlag = false;
  const redFlagThreshold = thresholds.redFlag.responseAtOrAbove;
  const defaultScaleMax = thresholds.weights.defaultScaleMax;

  for (const section of sections) {
    let sectionTotal = 0;
    for (const q of section.questions) {
      const raw = responses[q.id] ?? 0;
      const scaleMax = q.scaleMax ?? defaultScaleMax;
      const val = clamp(Number(raw) || 0, 0, scaleMax);
      const score = val * q.weight;
      sectionTotal += score;
      totalScore += score;

      if (!themeScores[q.themeId]) themeScores[q.themeId] = 0;
      themeScores[q.themeId] += score;

      if (q.redFlag && val >= redFlagThreshold) {
        redFlag = true;
      }
    }
    sectionScores[section.id] = sectionTotal;
  }

  return { themeScores, sectionScores, totalScore, redFlag };
}

function pickTopThemes(themeScores: Record<string, number>): { themeId: string; score: number }[] {
  return Object.entries(themeScores)
    .map(([themeId, score]) => ({ themeId, score }))
    .sort((a, b) => b.score - a.score)
    .slice(0, thresholds.topThemesCount);
}

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const responses: Record<string, number> = body?.responses ?? {};
    if (typeof responses !== 'object') {
      return new Response(JSON.stringify({ error: 'Invalid payload' }), { status: 400 });
    }

    const { themeScores, totalScore, redFlag } = computeScores(responses);
    const severityBand = toBand(totalScore, thresholds.overall);
    const severityLevel: ResultPayload['severityLevel'] =
      severityBand === 'critical' ? 'Critical' : severityBand === 'high' ? 'High' : severityBand === 'moderate' ? 'Moderate' : 'Low';

    const topThemeEntries = pickTopThemes(themeScores);

    const guidanceCache: Record<string, GuidanceTemplate> = {};
    async function getGuidance(themeId: string) {
      if (!guidanceCache[themeId]) {
        const g = await loadGuidance(themeId);
        if (g) guidanceCache[themeId] = g;
      }
      return guidanceCache[themeId];
    }

    let payload: ResultPayload;

    if (redFlag) {
      const crisisGuidance = await getGuidance(thresholds.redFlag.overrideThemeId);
      const band: 'low' | 'moderate' | 'high' = 'high';
      const summaryText = crisisGuidance?.severityBands[band].summaryText ?? 'Safety concerns detected.';
      const actions = crisisGuidance?.severityBands[band].actions ?? [];
      const resources = crisisGuidance?.severityBands[band].resources ?? [];

      payload = {
        summaryHeadline: 'Safety comes first',
        summaryBody: summaryText,
        severityLevel: 'Critical',
        topThemes: [
          {
            themeId: thresholds.redFlag.overrideThemeId,
            displayName: crisisGuidance?.displayName ?? 'Safety',
            severityBand: band,
            score: totalScore,
            summaryText,
          },
        ],
        nextSteps: actions,
        resources,
        disclaimer: 'This is a supportive, non-diagnostic summary. If you feel unsafe, prioritize immediate safety and seek help.',
      };

      return new Response(JSON.stringify(payload), {
        status: 200,
        headers: { 'content-type': 'application/json' },
      });
    }

    const topThemes = await Promise.all(
      topThemeEntries.map(async ({ themeId, score }) => {
        const guidance = await getGuidance(themeId);
        const band = toBand(score, thresholds.theme) as 'low' | 'moderate' | 'high';
        const summaryText = guidance?.severityBands[band].summaryText ?? '';
        const displayName = guidance?.displayName ?? themeId;
        return { themeId, displayName, severityBand: band, score, summaryText, guidance } as any;
      })
    );

    const nextSteps = topThemes.flatMap((t) => (t.guidance?.severityBands[t.severityBand].actions ?? []).slice(0, 2));
    const resources = topThemes.flatMap((t) => t.guidance?.severityBands[t.severityBand].resources ?? []);

    payload = {
      summaryHeadline: `${severityLevel} patterns to address`,
      summaryBody:
        topThemes[0]?.summaryText ||
        'Your responses show areas to strengthen. Focus on calm communication, safety, and mutual respect.',
      severityLevel,
      topThemes: topThemes.map((t) => ({
        themeId: t.themeId,
        displayName: t.displayName,
        severityBand: t.severityBand,
        score: t.score,
        summaryText: t.summaryText,
      })),
      nextSteps,
      resources,
      disclaimer: 'Supportive, non-diagnostic guidance. For emergencies or safety concerns, seek immediate help.',
    };

    return new Response(JSON.stringify(payload), {
      status: 200,
      headers: { 'content-type': 'application/json' },
    });
  } catch (err) {
    return new Response(JSON.stringify({ error: 'Unable to process request' }), { status: 500 });
  }
};
