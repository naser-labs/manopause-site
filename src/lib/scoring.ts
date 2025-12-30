/**
 * Assessment Scoring Engine
 *
 * This module encapsulates all scoring logic, separate from UI and configuration.
 * It computes categorical scores, applies timeline modifiers, and identifies safety flags.
 */

import type {
  AssessmentResponse,
  AssessmentScores,
  CategoryScore,
  LikertResponse,
  BinaryResponse,
  TimelineOption,
  AssessmentQuestion,
  AssessmentConfig,
} from '../types/assessment';

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Normalize a raw score to 0-100 scale
 */
function normalizeScore(raw: number, maxPossible: number): number {
  if (maxPossible === 0) return 0;
  return Math.min(100, Math.round((raw / maxPossible) * 100));
}

/**
 * Determine severity level based on normalized score and thresholds
 */
function determineSeverity(
  score: number,
  thresholds: { low: number; moderate: number; elevated: number; critical: number }
): 'low' | 'moderate' | 'elevated' | 'critical' {
  if (score >= thresholds.critical) return 'critical';
  if (score >= thresholds.elevated) return 'elevated';
  if (score >= thresholds.moderate) return 'moderate';
  return 'low';
}

/**
 * Calculate percentile ranking within a severity group
 */
function calculatePercentile(
  score: number,
  thresholds: { low: number; moderate: number; elevated: number; critical: number }
): number {
  // Percentile within the max possible (100)
  return Math.round((score / 100) * 100);
}

/**
 * Get timeline modifier multiplier
 */
function getTimelineModifier(
  timelineAnswers: Record<string, TimelineOption>,
  config: AssessmentConfig
): number {
  // Use the most recent/acute timeline answer to apply modifier
  const allAnswers = Object.values(timelineAnswers);

  // Default to 1.0 if no timeline data
  if (allAnswers.length === 0) return 1.0;

  // Find the most severe timeline option
  let maxMultiplier = 1.0;
  allAnswers.forEach((answer) => {
    const modifier = config.scoringRules.timelineModifiers.find((m) => m.timelineOption === answer);
    if (modifier && modifier.severityMultiplier > maxMultiplier) {
      maxMultiplier = modifier.severityMultiplier;
    }
  });

  return maxMultiplier;
}

/**
 * Extract response value safely
 */
function getResponseValue(
  response: LikertResponse | BinaryResponse | TimelineOption | string | string[] | undefined
): number | string | string[] | null {
  return response ?? null;
}

// ============================================================================
// SCORING COMPUTATION
// ============================================================================

/**
 * Compute individual category score
 */
export function computeCategoryScore(
  categoryKey: string,
  categoryRule: any,
  responses: Record<string, any>,
  questions: AssessmentQuestion[],
  thresholds: any
): CategoryScore {
  let rawScore = 0;
  let maxPossible = 0;
  let respondedQuestions = 0;

  // Sum up scores for all questions in this category
  categoryRule.questions.forEach((questionId: string) => {
    const response = responses[questionId];
    if (response === null || response === undefined) return;

    // Find the question to understand its structure
    const question = questions.find((q) => q.id === questionId);
    if (!question) return;

    respondedQuestions++;

    // Handle Likert responses (0-4 numeric)
    if (typeof response === 'number' && response >= 0 && response <= 4) {
      rawScore += response;
      maxPossible += 4;
    }
    // Handle binary responses (yes/no/unsure)
    else if (typeof response === 'string' && ['yes', 'no', 'unsure'].includes(response)) {
      if (response === 'yes') {
        rawScore += 4;
      } else if (response === 'unsure') {
        rawScore += 2;
      } else {
        rawScore += 0;
      }
      maxPossible += 4;
    }
  });

  // Avoid division by zero
  if (maxPossible === 0) {
    return {
      name: categoryRule.name,
      score: 0,
      raw: 0,
      maxPossible: 0,
      percentile: 0,
      severity: 'low',
    };
  }

  // Apply category weight
  rawScore *= categoryRule.weight;

  const normalizedScore = normalizeScore(rawScore, maxPossible);
  const severity = determineSeverity(normalizedScore, categoryRule.severityThresholds);
  const percentile = calculatePercentile(normalizedScore, categoryRule.severityThresholds);

  return {
    name: categoryRule.name,
    score: normalizedScore,
    raw: rawScore,
    maxPossible: maxPossible * categoryRule.weight,
    percentile,
    severity,
  };
}

/**
 * Identify safety flags from safety risk questions
 */
export function identifySafetyFlags(
  responses: Record<string, any>,
  safetyQuestions: AssessmentQuestion[]
): {
  hasCriticalRisk: boolean;
  criticalItems: string[];
  safetyNotes: string[];
} {
  const criticalItems: string[] = [];
  const safetyNotes: string[] = [];

  safetyQuestions.forEach((question) => {
    if (question.type !== 'binary') return;

    const response = responses[question.id];
    // Only flag if answer is "yes"
    if (response === 'yes') {
      criticalItems.push(question.question);

      // Add specific safety note based on which question flagged
      if (question.id === 'q25_self_harm') {
        safetyNotes.push(
          'You have indicated thoughts of self-harm. Please reach out to a crisis line or emergency services immediately.'
        );
      } else if (question.id === 'q26_substance_abuse') {
        safetyNotes.push('Substance abuse can intensify mental health struggles. Professional support is important.');
      } else if (question.id === 'q27_domestic_violence') {
        safetyNotes.push(
          'Violence in relationships is not acceptable. Resources are available to help you safely.'
        );
      } else if (question.id === 'q28_crisis') {
        safetyNotes.push('You are experiencing crisis-level distress. Emergency support is needed immediately.');
      }
    }
  });

  return {
    hasCriticalRisk: criticalItems.length > 0,
    criticalItems,
    safetyNotes,
  };
}

// ============================================================================
// MAIN SCORING FUNCTION
// ============================================================================

/**
 * Compute complete assessment scores from user responses
 *
 * @param responses - User's answer object from assessment
 * @param config - Assessment configuration including scoring rules
 * @returns Complete assessed scores including safety flags
 */
export function scoreAssessment(
  responses: Record<string, any>,
  config: AssessmentConfig
): AssessmentScores {
  const scoringRules = config.scoringRules;

  // Flatten all questions for reference
  const allQuestions = Object.values(config.questions).flat();

  // Get timeline modifier (will apply to all category scores)
  const timelineAnswers: Record<string, TimelineOption> = {};
  allQuestions.forEach((q) => {
    if (q.type === 'timeline' && responses[q.id]) {
      timelineAnswers[q.id] = responses[q.id];
    }
  });
  const timelineModifier = getTimelineModifier(timelineAnswers, config);

  // Compute emotional load score
  const emotionalLoadRule = scoringRules.categories['emotional_load'];
  let emotionalLoad = computeCategoryScore(
    'emotional_load',
    emotionalLoadRule,
    responses,
    allQuestions,
    config.scoringRules.thresholds.emotionalLoad
  );
  // Apply timeline modifier to emotional load
  emotionalLoad.score = Math.min(100, emotionalLoad.score * timelineModifier);
  emotionalLoad.severity = determineSeverity(
    emotionalLoad.score,
    emotionalLoadRule.severityThresholds
  );

  // Compute identity erosion score
  const identityErosionRule = scoringRules.categories['identity_erosion'];
  let identityErosion = computeCategoryScore(
    'identity_erosion',
    identityErosionRule,
    responses,
    allQuestions,
    config.scoringRules.thresholds.identityErosion
  );
  identityErosion.score = Math.min(100, identityErosion.score * timelineModifier);
  identityErosion.severity = determineSeverity(
    identityErosion.score,
    identityErosionRule.severityThresholds
  );

  // Compute stress & coping control score
  const stressControlRule = scoringRules.categories['stress_control'];
  let stressControl = computeCategoryScore(
    'stress_control',
    stressControlRule,
    responses,
    allQuestions,
    config.scoringRules.thresholds.emotionalLoad
  );
  stressControl.score = Math.min(100, stressControl.score * timelineModifier);
  stressControl.severity = determineSeverity(stressControl.score, stressControlRule.severityThresholds);

  // Compute relationship risk score
  const relationshipRiskRule = scoringRules.categories['relationship_risk'];
  let relationshipRisk = computeCategoryScore(
    'relationship_risk',
    relationshipRiskRule,
    responses,
    allQuestions,
    config.scoringRules.thresholds.relationshipRisk
  );
  relationshipRisk.score = Math.min(100, relationshipRisk.score * timelineModifier);
  relationshipRisk.severity = determineSeverity(
    relationshipRisk.score,
    relationshipRiskRule.severityThresholds
  );

  // Identify safety flags
  const safetyQuestions = config.questions.safety_risk;
  const safetyFlags = identifySafetyFlags(responses, safetyQuestions);

  return {
    emotionalLoad,
    identityErosion,
    relationshipRisk,
    stressControl,
    safetyFlags,
  };
}

/**
 * Determine if assessment meets criteria for a result category
 * This logic is separate to make it easy to adjust thresholds
 */
export function categorizeResult(
  scores: AssessmentScores,
  config: AssessmentConfig
): 'stable_strained' | 'identity_erosion' | 'high_relationship_risk' | 'critical_emotional_risk' {
  const em = scores.emotionalLoad.score;
  const id = scores.identityErosion.score;
  const rel = scores.relationshipRisk.score;

  // Critical emotional risk - highest priority
  if (em >= 70 || id >= 70 || scores.safetyFlags.hasCriticalRisk) {
    return 'critical_emotional_risk';
  }

  // High relationship risk
  if (rel >= 60 && (em >= 40 || id >= 40)) {
    return 'high_relationship_risk';
  }

  // Identity erosion phase
  if (id >= 50 && em >= 40) {
    return 'identity_erosion';
  }

  // Default: stable but strained
  return 'stable_strained';
}
