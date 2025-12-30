/**
 * Men's Life & Relationship Assessment - Complete Question Configuration
 * 
 * This config-driven approach allows easy modification and extension
 * of assessment questions without touching the scoring logic.
 */

import type {
  AssessmentConfig,
  AssessmentSection,
  LikertQuestion,
  BinaryQuestion,
  TimelineQuestion,
  TextQuestion,
} from '../types/assessment';

// ============================================================================
// SECTION 1: PERSONAL & LIFE CONTEXT
// ============================================================================
// Text-based questions to understand life situation without scoring

const personalContextQuestions: TextQuestion[] = [
  {
    id: 'q1_age',
    type: 'text',
    section: 'personal_context',
    question: 'What age range do you identify with?',
    placeholder: 'e.g., 25-34, 35-44, 45+',
    optional: true,
  },
  {
    id: 'q2_relationship',
    type: 'text',
    section: 'personal_context',
    question: 'How would you describe your current relationship status?',
    placeholder: 'Single, married, partnered, divorced, etc.',
    optional: true,
  },
  {
    id: 'q3_work',
    type: 'text',
    section: 'personal_context',
    question: 'What is your main source of work or primary activity?',
    placeholder: 'e.g., full-time job, self-employed, caregiving',
    optional: true,
  },
];

// ============================================================================
// SECTION 2: EMOTIONAL & MENTAL STATE (0-4 LIKERT SCALE)
// ============================================================================
// Scoring category: "emotional_load"
// These questions assess overall emotional wellbeing and stress levels

const emotionalStateQuestions: LikertQuestion[] = [
  {
    id: 'q4_overwhelm',
    type: 'likert',
    section: 'emotional_state',
    question: 'I feel overwhelmed by the demands in my life',
    description: 'This includes work, relationships, finances, and other responsibilities',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Not at all',
      maxLabel: 'Extremely',
    },
    category: 'emotional_load',
    weightage: 1.2,
  },
  {
    id: 'q5_anxious',
    type: 'likert',
    section: 'emotional_state',
    question: 'I experience anxiety or worry that is hard to control',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Never',
      maxLabel: 'Constantly',
    },
    category: 'emotional_load',
    weightage: 1.1,
  },
  {
    id: 'q6_mood',
    type: 'likert',
    section: 'emotional_state',
    question: 'I feel sad, down, or lacking in motivation',
    description: 'This includes loss of interest in things you normally enjoy',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Not at all',
      maxLabel: 'Most of the time',
    },
    category: 'emotional_load',
    weightage: 1.2,
  },
  {
    id: 'q7_irritable',
    type: 'likert',
    section: 'emotional_state',
    question: 'I feel irritable, angry, or on edge',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Rarely',
      maxLabel: 'Very often',
    },
    category: 'emotional_load',
    weightage: 1.0,
  },
  {
    id: 'q8_sleep',
    type: 'likert',
    section: 'emotional_state',
    question: 'I have trouble sleeping or feel exhausted',
    description: 'This includes insomnia, disrupted sleep, or feeling tired regardless of sleep',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Not an issue',
      maxLabel: 'Severe problem',
    },
    category: 'emotional_load',
    weightage: 1.1,
  },
  {
    id: 'q9_clarity',
    type: 'likert',
    section: 'emotional_state',
    question: 'I have difficulty concentrating or making decisions',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'No difficulty',
      maxLabel: 'Very difficult',
    },
    category: 'emotional_load',
    weightage: 1.0,
  },
];

// ============================================================================
// SECTION 3: STRESS, CONTROL & IDENTITY (0-4 LIKERT SCALE)
// ============================================================================
// Scoring categories: "identity_erosion" and "stress_control"
// These questions assess sense of self, autonomy, and control over life direction

const stressControlIdentityQuestions: LikertQuestion[] = [
  {
    id: 'q10_identity',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I feel like I\'ve lost touch with who I really am',
    description: 'This includes losing your sense of identity, purpose, or values',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Strongly disagree',
      maxLabel: 'Strongly agree',
    },
    category: 'identity_erosion',
    weightage: 1.3,
  },
  {
    id: 'q11_autonomy',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I feel I have little control over major decisions in my life',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'I have full control',
      maxLabel: 'I have no control',
    },
    category: 'identity_erosion',
    weightage: 1.2,
  },
  {
    id: 'q12_purpose',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I struggle to find meaning or purpose in my daily life',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'My life feels very purposeful',
      maxLabel: 'My life feels meaningless',
    },
    category: 'identity_erosion',
    weightage: 1.2,
  },
  {
    id: 'q13_performance',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I feel pressure to be someone I\'m not (at work, at home, or socially)',
    description: 'This includes masking, performing a role, or hiding your true self',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'I can be myself',
      maxLabel: 'Constant pressure to perform',
    },
    category: 'identity_erosion',
    weightage: 1.1,
  },
  {
    id: 'q14_stress_coping',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I have healthy ways to manage stress and emotions',
    description: 'This could include exercise, talking with friends, hobbies, therapy, etc.',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Very healthy coping',
      maxLabel: 'No healthy coping strategies',
    },
    category: 'stress_control',
    weightage: 1.0,
  },
  {
    id: 'q15_coping_behaviors',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I rely on unhealthy coping behaviors (alcohol, drugs, avoidance, etc.)',
    description: 'This includes substance use, isolating, obsessive work, etc.',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Never',
      maxLabel: 'Frequently',
    },
    category: 'stress_control',
    weightage: 1.1,
  },
];

// ============================================================================
// SECTION 4: RELATIONSHIP DYNAMICS (YES/NO/UNSURE)
// ============================================================================
// Scoring category: "relationship_risk"
// Binary questions that flag specific relationship concerns

const relationshipDynamicsQuestions: BinaryQuestion[] = [
  {
    id: 'q16_communication',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'I have difficulty communicating honestly with my partner/spouse',
    description: 'This includes avoiding difficult conversations or emotional disconnect',
    category: 'relationship_risk',
    weightage: 1.1,
  },
  {
    id: 'q17_conflict',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'My relationship involves frequent conflict or tension',
    description: 'Arguments, unresolved disagreements, or ongoing friction',
    category: 'relationship_risk',
    weightage: 1.2,
  },
  {
    id: 'q18_intimacy',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'I feel disconnected from my partner emotionally or physically',
    category: 'relationship_risk',
    weightage: 1.1,
  },
  {
    id: 'q19_support',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'My partner does not understand or support my struggles',
    category: 'relationship_risk',
    weightage: 1.0,
  },
  {
    id: 'q20_resentment',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'I feel resentment or bitterness toward my partner',
    category: 'relationship_risk',
    weightage: 1.2,
  },
  {
    id: 'q21_isolation',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'I am isolated from friends and family due to relationship dynamics',
    description: 'This includes being cut off or choosing to withdraw',
    category: 'relationship_risk',
    weightage: 1.1,
  },
];

// ============================================================================
// SECTION 5: TIMELINE & CHANGE DETECTION
// ============================================================================
// Scoring category: "timeline_modifier"
// These questions help determine severity based on duration and rate of change

const timelineChangeQuestions: TimelineQuestion[] = [
  {
    id: 'q22_emotional_timeline',
    type: 'timeline',
    section: 'timeline_change',
    question: 'When did your emotional struggles begin or worsen?',
    category: 'timeline_modifier',
    weightage: 1.0,
  },
  {
    id: 'q23_relationship_timeline',
    type: 'timeline',
    section: 'timeline_change',
    question: 'When did you first notice relationship concerns?',
    category: 'timeline_modifier',
    weightage: 0.9,
  },
  {
    id: 'q24_change_rate',
    type: 'timeline',
    section: 'timeline_change',
    question: 'How quickly have things been changing?',
    description: 'Rapid changes may indicate acute crisis; gradual changes suggest ongoing erosion',
    category: 'timeline_modifier',
    weightage: 1.0,
  },
];

// ============================================================================
// SECTION 6: SAFETY & RISK CHECK
// ============================================================================
// These are critical safety screening questions
// Any "yes" responses trigger immediate safety flags

const safetyRiskQuestions: BinaryQuestion[] = [
  {
    id: 'q25_self_harm',
    type: 'binary',
    section: 'safety_risk',
    question: 'Have you thought about harming yourself or ending your life?',
    description: 'This is important for your safety. Please answer honestly.',
    category: 'safety_flag',
    isSafetyFlag: true,
    weightage: 2.0,
  },
  {
    id: 'q26_substance_abuse',
    type: 'binary',
    section: 'safety_risk',
    question: 'Are you struggling with substance abuse or addiction?',
    description: 'This includes alcohol, drugs, prescription medications, or behavioral addictions',
    category: 'safety_flag',
    isSafetyFlag: true,
    weightage: 1.8,
  },
  {
    id: 'q27_domestic_violence',
    type: 'binary',
    section: 'safety_risk',
    question: 'Is there physical aggression or abuse in your relationship?',
    description: 'Either you causing harm or experiencing harm',
    category: 'safety_flag',
    isSafetyFlag: true,
    weightage: 2.0,
  },
  {
    id: 'q28_crisis',
    type: 'binary',
    section: 'safety_risk',
    question: 'Are you currently in crisis or experiencing thoughts you cannot control?',
    category: 'safety_flag',
    isSafetyFlag: true,
    weightage: 2.0,
  },
];

// ============================================================================
// COMPLETE ASSESSMENT CONFIGURATION
// ============================================================================

export const MLRA_CONFIG: AssessmentConfig = {
  id: 'mlra-v1',
  version: '1.0.0',
  name: 'Men\'s Life & Relationship Assessment',
  description:
    'A comprehensive, non-judgmental assessment designed to help men understand their emotional wellbeing, identity, relationships, and safety. Responses are anonymous by default.',

  questions: {
    personal_context: personalContextQuestions,
    emotional_state: emotionalStateQuestions,
    stress_control_identity: stressControlIdentityQuestions,
    relationship_dynamics: relationshipDynamicsQuestions,
    timeline_change: timelineChangeQuestions,
    safety_risk: safetyRiskQuestions,
  },

  // Scoring rules - used by the scoring engine
  scoringRules: {
    categories: {
      emotional_load: {
        name: 'Emotional Load',
        description: 'Overall emotional stress, mood, anxiety, and sleep quality',
        questions: ['q4_overwhelm', 'q5_anxious', 'q6_mood', 'q7_irritable', 'q8_sleep', 'q9_clarity'],
        weight: 1.0,
        severityThresholds: {
          low: 12,
          moderate: 18,
          elevated: 24,
          critical: 30,
        },
      },
      identity_erosion: {
        name: 'Identity Erosion',
        description: 'Loss of identity, autonomy, purpose, and need to perform',
        questions: ['q10_identity', 'q11_autonomy', 'q12_purpose', 'q13_performance'],
        weight: 1.1,
        severityThresholds: {
          low: 8,
          moderate: 12,
          elevated: 16,
          critical: 20,
        },
      },
      stress_control: {
        name: 'Stress & Coping Control',
        description: 'Ability to manage stress and reliance on healthy vs unhealthy coping',
        questions: ['q14_stress_coping', 'q15_coping_behaviors'],
        weight: 0.9,
        severityThresholds: {
          low: 4,
          moderate: 6,
          elevated: 8,
          critical: 10,
        },
      },
      relationship_risk: {
        name: 'Relationship Risk',
        description: 'Quality of communication, conflict, intimacy, and support in relationships',
        questions: ['q16_communication', 'q17_conflict', 'q18_intimacy', 'q19_support', 'q20_resentment', 'q21_isolation'],
        weight: 1.0,
        severityThresholds: {
          low: 2,
          moderate: 3,
          elevated: 4,
          critical: 6,
        },
      },
    },

    thresholds: {
      emotionalLoad: {
        low: 25,
        moderate: 40,
        elevated: 60,
        critical: 80,
      },
      identityErosion: {
        low: 25,
        moderate: 40,
        elevated: 60,
        critical: 80,
      },
      relationshipRisk: {
        low: 25,
        moderate: 40,
        elevated: 60,
        critical: 80,
      },
    },

    // Timeline modifiers - increase severity for recent/rapid changes
    timelineModifiers: [
      {
        timelineOption: 'less_than_3_months',
        severityMultiplier: 1.4,
        description: 'Recent onset (very concerning)',
      },
      {
        timelineOption: '3_to_6_months',
        severityMultiplier: 1.2,
        description: 'Recent changes (concerning)',
      },
      {
        timelineOption: '6_to_12_months',
        severityMultiplier: 1.0,
        description: 'Established pattern',
      },
      {
        timelineOption: 'over_1_year',
        severityMultiplier: 0.9,
        description: 'Long-standing issue',
      },
      {
        timelineOption: 'gradual_change',
        severityMultiplier: 1.0,
        description: 'Slow erosion over time',
      },
      {
        timelineOption: 'no_change',
        severityMultiplier: 0.7,
        description: 'Stable (baseline)',
      },
    ],
  },

  // Result categories and thresholds
  resultCategories: {
    stable_strained: {
      category: 'stable_strained',
      scoreRanges: {
        emotional: [0, 40],
        identity: [0, 40],
        relationship: [0, 40],
      },
      headline: 'Stable but Strained',
      description:
        'You are managing most areas of your life, but there is noticeable strain that deserves attention.',
      validationMessage:
        'Many men experience periods of strain while still maintaining overall stability. This is a good time to invest in self-care and strengthening your support system.',
      recommendedActions: [
        'Develop regular self-care practices',
        'Build or strengthen social connections',
        'Consider preventative counseling',
        'Explore stress management techniques',
      ],
    },

    identity_erosion: {
      category: 'identity_erosion',
      scoreRanges: {
        emotional: [40, 100],
        identity: [40, 100],
        relationship: [0, 60],
      },
      headline: 'Identity Erosion Phase',
      description:
        'You are experiencing a significant loss of identity and sense of self. This often happens gradually and can be reversed with focused work.',
      validationMessage:
        'Identity erosion is common among men who prioritize others\' needs, face major life transitions, or navigate complex relationships. Recovery is absolutely possible.',
      recommendedActions: [
        'Work with a therapist on identity and values',
        'Take concrete steps to reclaim your voice',
        'Reconnect with activities that bring you joy',
        'Evaluate relationships that may be depleting you',
      ],
    },

    high_relationship_risk: {
      category: 'high_relationship_risk',
      scoreRanges: {
        emotional: [30, 100],
        identity: [30, 100],
        relationship: [50, 100],
      },
      headline: 'High Relationship Risk',
      description:
        'Your relationship is showing significant strain that requires attention. This may involve poor communication, unresolved conflict, or fundamental incompatibility.',
      validationMessage:
        'Relationship difficulties are painful, but they are also addressable. Many couples improve significantly with professional support.',
      recommendedActions: [
        'Seek couples counseling or therapy',
        'Have honest conversations about your needs',
        'Consider individual therapy to clarify your values',
        'Establish healthy boundaries if needed',
      ],
    },

    critical_emotional_risk: {
      category: 'critical_emotional_risk',
      scoreRanges: {
        emotional: [70, 100],
        identity: [60, 100],
        relationship: [60, 100],
      },
      headline: 'Critical Emotional Risk',
      description:
        'You are experiencing significant emotional distress that requires professional support. You are not alone, and help is available.',
      validationMessage:
        'What you are experiencing is serious, but treatable. Speaking with a mental health professional is not a sign of weakness—it is a sign of strength and self-awareness.',
      recommendedActions: [
        'Reach out to a mental health professional immediately',
        'Contact a crisis line if you are in danger',
        'Build a safety plan with professional support',
        'Tell someone you trust about what you are experiencing',
      ],
    },
  },
};
