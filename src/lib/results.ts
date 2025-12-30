/**
 * Results Engine
 *
 * Transforms scores into personalized, validation-focused result summaries.
 * Generates result text without shame, blame, or pathologization.
 */

import type {
  AssessmentResult,
  AssessmentScores,
  ResultCategory,
  RecommendedPath,
  AssessmentConfig,
} from '../types/assessment';

// ============================================================================
// RESULT TEMPLATE GENERATORS
// ============================================================================

/**
 * Generate personalized summary for "Stable but Strained" result
 */
function generateStableStrainedSummary(scores: AssessmentScores): string {
  const parts: string[] = [];

  parts.push(
    'You're navigating life with more pressure than you might ideally want, but you're still standing. That matters.'
  );

  if (scores.emotionalLoad.score > 30) {
    parts.push(
      `Your emotional load is moderate (${Math.round(scores.emotionalLoad.score)}/100). You're managing, but not thriving.`
    );
  }

  if (scores.relationshipRisk.score > 30) {
    parts.push(
      `There's noticeable strain in your relationships. This is addressable with attention and honest conversation.`
    );
  }

  if (scores.stressControl.score > 30) {
    parts.push(
      `Your stress management could be stronger. Small shifts in how you handle pressure can make a real difference.`
    );
  }

  return parts.join(' ');
}

/**
 * Generate personalized summary for "Identity Erosion" result
 */
function generateIdentityErosionSummary(scores: AssessmentScores): string {
  const parts: string[] = [];

  parts.push(
    `You're experiencing a loss of identity and sense of self (identity erosion score: ${Math.round(scores.identityErosion.score)}/100).`
  );

  parts.push(
    `This often happens gradually—through prioritizing others' needs, major transitions, or relationships that demand you shrink.`
  );

  if (scores.emotionalLoad.score > 40) {
    parts.push(`The emotional impact is significant, with anxiety, mood changes, or exhaustion.`);
  }

  parts.push(
    `The good news: identity erosion can be reversed. Recovery starts with reconnecting to who you are and what matters to you.`
  );

  return parts.join(' ');
}

/**
 * Generate personalized summary for "High Relationship Risk" result
 */
function generateHighRelationshipRiskSummary(scores: AssessmentScores): string {
  const parts: string[] = [];

  const relScore = Math.round(scores.relationshipRisk.score);
  parts.push(
    `Your relationship is showing significant strain (relationship risk score: ${relScore}/100). This is painful, and it needs attention.`
  );

  if (scores.relationshipRisk.severity === 'critical') {
    parts.push(`The issues are severe. This is a moment where professional support—couples therapy—is crucial.`);
  } else {
    parts.push(
      `Poor communication, unresolved conflict, or a loss of intimacy often underlie this. These patterns can change.`
    );
  }

  if (scores.identityErosion.score > 40) {
    parts.push(
      `You're also losing yourself in the relationship. Both of you may need individual support alongside couple's work.`
    );
  }

  return parts.join(' ');
}

/**
 * Generate personalized summary for "Critical Emotional Risk" result
 */
function generateCriticalEmotionalRiskSummary(scores: AssessmentScores, hasSafetyFlags: boolean): string {
  const parts: string[] = [];

  const emScore = Math.round(scores.emotionalLoad.score);
  parts.push(
    `You are experiencing significant emotional distress (emotional load score: ${emScore}/100). This requires professional support.`
  );

  if (hasSafetyFlags) {
    parts.push(
      `You have answered "yes" to critical safety questions. Your wellbeing is at serious risk. Please reach out to a mental health professional or crisis line immediately.`
    );
  } else {
    parts.push(
      `What you're experiencing is serious—but it is treatable. Depression, anxiety, identity loss, and relationship breakdown often happen together and can be addressed.`
    );
  }

  parts.push(
    `Speaking with a mental health professional is not a sign of weakness. It is a sign of strength and self-awareness.`
  );

  return parts.join(' ');
}

/**
 * Generate key findings list based on scores
 */
function generateKeyFindings(scores: AssessmentScores): string[] {
  const findings: string[] = [];

  if (scores.emotionalLoad.severity === 'critical') {
    findings.push('Critical levels of emotional stress, anxiety, or mood disturbance');
  } else if (scores.emotionalLoad.severity === 'elevated') {
    findings.push('Elevated emotional stress affecting sleep, focus, and wellbeing');
  }

  if (scores.identityErosion.severity === 'critical') {
    findings.push('Significant loss of identity and sense of self');
  } else if (scores.identityErosion.severity === 'elevated') {
    findings.push('Notable erosion of identity and autonomy');
  }

  if (scores.relationshipRisk.severity === 'critical') {
    findings.push('Critical relationship dysfunction');
  } else if (scores.relationshipRisk.severity === 'elevated') {
    findings.push('Significant relationship strain and communication breakdown');
  }

  if (scores.stressControl.severity === 'elevated' || scores.stressControl.severity === 'critical') {
    findings.push('Weak stress management and reliance on unhealthy coping strategies');
  }

  // Add positive findings if present
  if (scores.emotionalLoad.severity === 'low') {
    findings.push('Emotional resilience despite current challenges');
  }

  if (scores.relationshipRisk.severity === 'low') {
    findings.push('Relationship foundation that can be built upon');
  }

  return findings.length > 0 ? findings : ['You are managing current challenges'];
}

/**
 * Generate timeline insights from change trajectory
 */
function generateTimelineInsights(
  responseData: Record<string, any>,
  hasRapidOnset: boolean
): { insights: string; changeIndicators: string[] } {
  const changeIndicators: string[] = [];

  const q22 = responseData['q22_emotional_timeline'];
  const q23 = responseData['q23_relationship_timeline'];
  const q24 = responseData['q24_change_rate'];

  if (q22 === 'less_than_3_months' || q23 === 'less_than_3_months') {
    changeIndicators.push('Recent onset of difficulties (concerning)');
  }

  if (q24 === 'gradual_change') {
    changeIndicators.push('Slow erosion over time (identity erosion pattern)');
  } else if (q24 === 'less_than_3_months') {
    changeIndicators.push('Rapid deterioration (acute crisis pattern)');
  }

  if (q22 === 'over_1_year' && q23 === 'over_1_year') {
    changeIndicators.push('Long-standing pattern (well-established issue)');
  }

  const insight =
    changeIndicators.length > 0
      ? changeIndicators.join('; ')
      : 'Stable pattern of challenges over time';

  return {
    insights: insight,
    changeIndicators,
  };
}

// ============================================================================
// SAFETY RECOMMENDATIONS
// ============================================================================

/**
 * Generate safety-specific recommendation
 */
function generateSafetyRecommendation(criticalItems: string[]): string | undefined {
  if (criticalItems.length === 0) return undefined;

  if (criticalItems.some((item) => item.includes('harming') || item.includes('ending your life'))) {
    return 'National Suicide Prevention Lifeline: 988 (US). You matter, and help is available 24/7.';
  }

  if (criticalItems.some((item) => item.includes('violence') || item.includes('abuse'))) {
    return 'National Domestic Violence Hotline: 1-800-799-7233. Safety plans and resources available 24/7.';
  }

  if (criticalItems.some((item) => item.includes('substance'))) {
    return 'SAMHSA National Helpline: 1-800-662-4357. Free, confidential support for substance use.';
  }

  return 'Please reach out to a mental health professional or crisis line. You do not have to face this alone.';
}

// ============================================================================
// RECOMMENDED PATH GENERATION
// ============================================================================

/**
 * Generate recommended next steps based on result category
 */
function generateRecommendedPath(
  category: ResultCategory,
  scores: AssessmentScores,
  config: AssessmentConfig
): RecommendedPath {
  const categoryConfig = config.resultCategories[category];

  let priority: 'immediate' | 'high' | 'standard' = 'standard';

  if (category === 'critical_emotional_risk') {
    priority = 'immediate';
  } else if (category === 'identity_erosion' || category === 'high_relationship_risk') {
    priority = 'high';
  }

  // Customize actions based on scores
  let actions = [...categoryConfig.recommendedActions];

  if (scores.stressControl.severity === 'elevated' || scores.stressControl.severity === 'critical') {
    if (!actions.some((a) => a.includes('stress'))) {
      actions.push('Learn evidence-based stress management techniques');
    }
  }

  if (scores.relationshipRisk.severity === 'critical') {
    actions = actions.filter((a) => !a.includes('reevaluate'));
    actions.unshift('Seek professional couples counseling immediately');
  }

  // Resources tailored to category
  const resources = generateResourcesForCategory(category);

  return {
    category,
    priority,
    actions,
    resources,
    validationMessage: categoryConfig.validationMessage,
    followUpPeriod: priority === 'immediate' ? 'Within 1 week' : 'Within 2-4 weeks',
  };
}

/**
 * Generate resource recommendations based on result category
 */
function generateResourcesForCategory(category: ResultCategory) {
  const baseResources = [
    {
      type: 'professional' as const,
      title: 'Find a Therapist',
      description: 'Therapy can help you process emotions, understand patterns, and develop new strategies.',
      link: 'https://www.psychologytoday.com',
      icon: '👤',
    },
  ];

  if (category === 'critical_emotional_risk') {
    return [
      {
        type: 'professional' as const,
        title: 'Crisis Support',
        description: '988 Suicide & Crisis Lifeline (US). Free, 24/7 call or text support.',
        link: 'https://988lifeline.org',
        icon: '🆘',
      },
      ...baseResources,
    ];
  }

  if (category === 'high_relationship_risk') {
    return [
      {
        type: 'professional' as const,
        title: 'Couples Therapy',
        description: 'A therapist trained in couples work can help rebuild communication and connection.',
        link: 'https://www.aamft.org',
        icon: '💑',
      },
      ...baseResources,
      {
        type: 'self_help' as const,
        title: 'Relationship Communication',
        description: 'Learn tools for having difficult conversations with your partner.',
        link: '',
        icon: '💬',
      },
    ];
  }

  if (category === 'identity_erosion') {
    return [
      ...baseResources,
      {
        type: 'self_help' as const,
        title: 'Values & Identity Work',
        description: 'Explore who you are, what matters to you, and how to reclaim your voice.',
        icon: '🧭',
      },
      {
        type: 'support' as const,
        title: 'Men\'s Support Groups',
        description: 'Connect with other men working through similar challenges.',
        icon: '🤝',
      },
    ];
  }

  return baseResources;
}

// ============================================================================
// MAIN RESULT GENERATION FUNCTION
// ============================================================================

/**
 * Generate complete assessment result from scores
 *
 * @param sessionId - Unique session identifier
 * @param category - Result category from categorization logic
 * @param scores - Computed assessment scores
 * @param responseData - Raw response data (for timeline/context)
 * @param assessmentStartTime - Unix timestamp when assessment started
 * @param config - Assessment configuration
 * @returns Complete assessment result ready for display
 */
export function generateAssessmentResult(
  sessionId: string,
  category: ResultCategory,
  scores: AssessmentScores,
  responseData: Record<string, any>,
  assessmentStartTime: number,
  config: AssessmentConfig
): AssessmentResult {
  // Determine if there's rapid onset (risk factor)
  const hasRapidOnset =
    responseData['q22_emotional_timeline'] === 'less_than_3_months' ||
    responseData['q23_relationship_timeline'] === 'less_than_3_months';

  // Generate summary based on category
  let summaryHeadline = config.resultCategories[category].headline;
  let summaryText = '';

  if (category === 'stable_strained') {
    summaryText = generateStableStrainedSummary(scores);
  } else if (category === 'identity_erosion') {
    summaryText = generateIdentityErosionSummary(scores);
  } else if (category === 'high_relationship_risk') {
    summaryText = generateHighRelationshipRiskSummary(scores);
  } else if (category === 'critical_emotional_risk') {
    summaryText = generateCriticalEmotionalRiskSummary(scores, scores.safetyFlags.hasCriticalRisk);
  }

  // Generate supporting data
  const keyFindings = generateKeyFindings(scores);
  const { insights: timelineInsights, changeIndicators } = generateTimelineInsights(
    responseData,
    hasRapidOnset
  );
  const recommendedPath = generateRecommendedPath(category, scores, config);
  const isSafetyRisk = scores.safetyFlags.hasCriticalRisk;
  const safetyRecommendation = generateSafetyRecommendation(scores.safetyFlags.criticalItems);

  // Calculate assessment duration
  const assessmentDurationSeconds = Math.round((Date.now() - assessmentStartTime) / 1000);

  return {
    sessionId,
    category,
    scores,
    summaryHeadline,
    summaryText,
    keyFindings,
    recommendedPath,
    timelineInsights,
    changeIndicators,
    isSafetyRisk,
    safetyRecommendation,
    generatedAt: Date.now(),
    assessmentDurationSeconds,
  };
}
