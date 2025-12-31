import { ANSWER_SCALE, CheckInQuestion, Domain, DOMAIN_COPY, QUESTIONS, AnswerOption } from './questions';

const SCORE_MAP: Record<Exclude<AnswerOption, 'skip'>, number> = {
  never: 0,
  rarely: 25,
  sometimes: 50,
  often: 75,
  almostAlways: 100
};

export interface DomainScore {
  domain: Domain;
  label: string;
  score: number | null; // null when no answered items in domain
  answered: number;
  total: number;
}

export interface Insight {
  id: string;
  title: string;
  summary: string;
  severity: 'info' | 'elevated' | 'high';
  safetyCallout?: boolean;
}

export interface CheckInResults {
  domainScores: DomainScore[];
  overallScore: number | null;
  insights: Insight[];
  summaryText: string;
}

function scoreAnswer(answer: AnswerOption | undefined, reverse = false): number | null {
  if (!answer || answer === 'skip') return null;
  const base = SCORE_MAP[answer];
  return reverse ? 100 - base : base;
}

export function calculateDomainScores(
  answers: Record<string, AnswerOption | undefined>,
  questions: CheckInQuestion[] = QUESTIONS
): DomainScore[] {
  const grouped: Record<Domain, { scores: number[]; total: number }> = {
    emotionalSafety: { scores: [], total: 0 },
    conflictBehavior: { scores: [], total: 0 },
    controlAutonomy: { scores: [], total: 0 },
    accountabilityRepair: { scores: [], total: 0 },
    stressLoad: { scores: [], total: 0 }
  };

  questions.forEach((q) => {
    grouped[q.domain].total += 1;
    const scored = scoreAnswer(answers[q.id], q.reverse);
    if (scored !== null) {
      grouped[q.domain].scores.push(scored);
    }
  });

  return (Object.keys(grouped) as Domain[]).map((domain) => {
    const { scores, total } = grouped[domain];
    const score = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
    return {
      domain,
      label: DOMAIN_COPY[domain].label,
      score,
      answered: scores.length,
      total
    };
  });
}

function computeOverall(domainScores: DomainScore[]): number | null {
  const scored = domainScores.filter((d) => d.score !== null);
  if (!scored.length) return null;
  const avg = scored.reduce((sum, d) => sum + (d.score ?? 0), 0) / scored.length;
  return Math.round(avg);
}

export function generateInsights(domainScores: DomainScore[]): Insight[] {
  const insights: Insight[] = [];

  const get = (domain: Domain) => domainScores.find((d) => d.domain === domain);

  const conflict = get('conflictBehavior');
  if (conflict && conflict.score !== null && conflict.score >= 65) {
    insights.push({
      id: 'escalation',
      title: 'Escalation risk present',
      summary: 'Conflict shows signs of escalation (raised voices, insults, or tension that lingers). Prioritize de-escalation plans and safe exit strategies when needed.',
      severity: conflict.score >= 80 ? 'high' : 'elevated',
      safetyCallout: true
    });
  }

  const control = get('controlAutonomy');
  if (control && control.score !== null && control.score >= 60) {
    insights.push({
      id: 'control',
      title: 'Control / boundary concerns',
      summary: 'Monitoring, pressure to share access, or restricted movement suggest boundary strain. Clarify what is private, set limits, and plan for digital safety.',
      severity: control.score >= 75 ? 'high' : 'elevated',
      safetyCallout: true
    });
  }

  const emotional = get('emotionalSafety');
  if (emotional && emotional.score !== null && emotional.score >= 60) {
    insights.push({
      id: 'emotional-strain',
      title: 'Emotional strain elevated',
      summary: 'Feeling unsafe sharing feelings or bracing for reactions signals emotional strain. Build calm check-ins, pause agreements, and support networks.',
      severity: emotional.score >= 75 ? 'high' : 'elevated'
    });
  }

  const accountability = get('accountabilityRepair');
  if (accountability && accountability.score !== null && accountability.score >= 55) {
    insights.push({
      id: 'repair-gaps',
      title: 'Repair & accountability gaps',
      summary: 'If apologies lack follow-through or blame shifts to you, it may be harder to rebuild trust. Consider boundaries, documentation, and clearer agreements.',
      severity: accountability.score >= 70 ? 'high' : 'elevated'
    });
  }

  const stress = get('stressLoad');
  if (stress && stress.score !== null && stress.score >= 55) {
    insights.push({
      id: 'stress-spillover',
      title: 'High stress spillover',
      summary: 'External pressures are affecting how you both show up. Lowering stress load can reduce conflict intensity and improve safety.',
      severity: stress.score >= 70 ? 'high' : 'elevated'
    });
  }

  if (!insights.length) {
    insights.push({
      id: 'steady',
      title: 'Patterns look steadier right now',
      summary: 'Current responses show more steady patterns. Keep practicing de-escalation, boundaries, and stress buffers to maintain stability.',
      severity: 'info'
    });
  }

  return insights;
}

export function buildSummaryText(domainScores: DomainScore[], insights: Insight[]): string {
  const header = 'Relationship Check-In — summary (educational only, not advice or diagnosis)';
  const lines = [header, ''];
  lines.push('Domain scores (0–100, higher = more strain):');
  domainScores.forEach((d) => {
    const scoreText = d.score === null ? 'no answers yet' : `${d.score}/100`;
    lines.push(`- ${d.label}: ${scoreText}`);
  });

  lines.push('', 'Noticings:');
  insights.forEach((insight) => {
    lines.push(`- ${insight.title}: ${insight.summary}`);
  });

  lines.push('', 'These results are patterns, not a diagnosis.');
  lines.push('What you can do next: De-escalation, Boundaries, Documentation, Digital Safety (see manopause.help/tools).');

  return lines.join('\n');
}

export function getCheckInResults(
  answers: Record<string, AnswerOption | undefined>,
  questions: CheckInQuestion[] = QUESTIONS
): CheckInResults {
  const domainScores = calculateDomainScores(answers, questions);
  const overallScore = computeOverall(domainScores);
  const insights = generateInsights(domainScores);
  const summaryText = buildSummaryText(domainScores, insights);
  return { domainScores, overallScore, insights, summaryText };
}

export { QUESTIONS, DOMAIN_COPY, ANSWER_SCALE, SCORE_MAP };
