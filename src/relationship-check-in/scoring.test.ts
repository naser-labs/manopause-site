import { describe, expect, it } from 'vitest';
import { calculateDomainScores, generateInsights, getCheckInResults, buildSummaryText, QUESTIONS } from './scoring';
import { AnswerOption } from './questions';

type AnswerMap = Record<string, AnswerOption>;

describe('Relationship Check-In scoring', () => {
  it('averages domain scores with reverse-coded items and ignores skips', () => {
    const answers: AnswerMap = {
      'es-1': 'almostAlways', // reverse -> 0
      'es-3': 'often', // 75
      'cb-1': 'never', // 0
      'cb-3': 'almostAlways', // reverse -> 0
      'sl-1': 'skip'
    } as AnswerMap;

    const domainScores = calculateDomainScores(answers, QUESTIONS);
    const emotional = domainScores.find((d) => d.domain === 'emotionalSafety');
    const conflict = domainScores.find((d) => d.domain === 'conflictBehavior');
    const stress = domainScores.find((d) => d.domain === 'stressLoad');

    expect(emotional?.score).toBe(38); // (0 + 75) / 2 = 37.5 → 38
    expect(emotional?.answered).toBe(2);
    expect(conflict?.score).toBe(0);
    expect(conflict?.answered).toBe(2);
    expect(stress?.score).toBeNull();
  });

  it('computes overall average from answered domains and returns steady insight when none fire', () => {
    const answers: AnswerMap = {
      'cb-1': 'almostAlways', // 100
      'cb-2': 'rarely', // 25
      'cb-3': 'almostAlways', // reverse -> 0
      'cb-4': 'rarely' // reverse -> 75
    } as AnswerMap;

    const results = getCheckInResults(answers, QUESTIONS);
    const conflict = results.domainScores.find((d) => d.domain === 'conflictBehavior');

    expect(conflict?.score).toBe(50); // (100 + 25 + 0 + 75) / 4
    expect(results.overallScore).toBe(50);
    expect(results.insights).toHaveLength(1);
    expect(results.insights[0].id).toBe('steady');
    expect(results.summaryText).toContain('not a diagnosis');
    expect(results.summaryText).toContain('Conflict Behavior');
    expect(results.summaryText).toContain('no answers yet');
  });

  it('flags elevated patterns with correct severity and safety callouts', () => {
    const answers: AnswerMap = {
      // Emotional Safety (avg 75)
      'es-1': 'never', // reverse -> 100
      'es-2': 'sometimes', // reverse -> 50
      'es-3': 'often', // 75
      'es-4': 'rarely', // reverse -> 75
      // Conflict Behavior (avg 88)
      'cb-1': 'almostAlways', // 100
      'cb-2': 'often', // 75
      'cb-3': 'never', // reverse -> 100
      'cb-4': 'rarely', // reverse -> 75
      // Control & Autonomy (avg 81)
      'ca-1': 'often', // 75
      'ca-2': 'often', // 75
      'ca-3': 'rarely', // reverse -> 75
      'ca-4': 'almostAlways', // 100
      // Accountability & Repair (avg 88)
      'ar-1': 'rarely', // reverse -> 75
      'ar-2': 'almostAlways', // 100
      'ar-3': 'never', // reverse -> 100
      'ar-4': 'often', // 75
      // Stress Load (avg 75)
      'sl-1': 'often', // 75
      'sl-2': 'rarely', // reverse -> 75
      'sl-3': 'often', // 75
      'sl-4': 'almostAlways', // 100
      'sl-5': 'sometimes' // reverse -> 50
    } as AnswerMap;

    const domainScores = calculateDomainScores(answers, QUESTIONS);
    const insights = generateInsights(domainScores);
    const byId = Object.fromEntries(insights.map((i) => [i.id, i]));

    expect(byId['escalation']).toBeTruthy();
    expect(byId['escalation'].severity).toBe('high');
    expect(byId['escalation'].safetyCallout).toBe(true);

    expect(byId['control']).toBeTruthy();
    expect(byId['control'].severity).toBe('high');
    expect(byId['control'].safetyCallout).toBe(true);

    expect(byId['emotional-strain']).toBeTruthy();
    expect(byId['emotional-strain'].severity).toBe('high');

    expect(byId['repair-gaps']).toBeTruthy();
    expect(byId['repair-gaps'].severity).toBe('high');

    expect(byId['stress-spillover']).toBeTruthy();
    expect(byId['stress-spillover'].severity).toBe('high');

    // No steady insight when thresholds fire
    expect(insights.some((i) => i.id === 'steady')).toBe(false);
  });
});

// Smoke test for summary format to catch accidental regressions
it('buildSummaryText includes labels, scores, insights, and guardrails', () => {
  const answers: AnswerMap = {
    'ca-1': 'often',
    'ca-2': 'rarely',
    'ca-3': 'never',
    'ca-4': 'rarely'
  } as AnswerMap;

  const domainScores = calculateDomainScores(answers, QUESTIONS);
  const insights = generateInsights(domainScores);
  const summary = buildSummaryText(domainScores, insights);

  expect(summary).toContain('Relationship Check-In — summary');
  expect(summary).toContain('Control & Autonomy');
  expect(summary).toContain('These results are patterns, not a diagnosis');
  expect(summary.split('\n').length).toBeGreaterThan(5);
});
