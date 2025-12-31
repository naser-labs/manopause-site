/**
 * Women's Life & Relationship Assessment - Complete Question Configuration
 * 
 * Gender-specific assessment questions tailored for women experiencing relationship difficulties,
 * abuse patterns, emotional distress, and seeking support.
 */

import type {
  AssessmentConfig,
  LikertQuestion,
  BinaryQuestion,
  TimelineQuestion,
  TextQuestion,
} from '../types/assessment';

// ============================================================================
// SECTION 1: PERSONAL & LIFE CONTEXT
// ============================================================================

const personalContextQuestions: TextQuestion[] = [
  {
    id: 'w_q1_age',
    type: 'text',
    section: 'personal_context',
    question: 'What age range do you identify with?',
    placeholder: 'e.g., 25-34, 35-44, 45+',
    optional: true,
  },
  {
    id: 'w_q2_relationship',
    type: 'text',
    section: 'personal_context',
    question: 'How would you describe your current relationship status?',
    placeholder: 'Single, married, partnered, divorced, etc.',
    optional: true,
  },
  {
    id: 'w_q3_support',
    type: 'text',
    section: 'personal_context',
    question: 'Do you have children or others depending on you?',
    placeholder: 'e.g., children, aging parents, other dependents',
    optional: true,
  },
];

// ============================================================================
// SECTION 2: EMOTIONAL & MENTAL STATE (0-4 LIKERT SCALE)
// ============================================================================

const emotionalStateQuestions: LikertQuestion[] = [
  {
    id: 'w_q4_overwhelm',
    type: 'likert',
    section: 'emotional_state',
    question: 'I feel overwhelmed by responsibilities at home, work, or in my relationships',
    description: 'This includes caregiving, household management, emotional labor, and other demands',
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
    id: 'w_q5_anxious',
    type: 'likert',
    section: 'emotional_state',
    question: 'I experience anxiety or constant worry that interferes with daily life',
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
    id: 'w_q6_mood',
    type: 'likert',
    section: 'emotional_state',
    question: 'I feel sad, hopeless, or have lost interest in things I used to enjoy',
    description: 'This includes feelings of depression or persistent low mood',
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
    id: 'w_q7_fear',
    type: 'likert',
    section: 'emotional_state',
    question: 'I feel afraid or on edge in my relationship or home environment',
    description: 'This includes feeling unsafe, walking on eggshells, or hypervigilant',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Never',
      maxLabel: 'Very often',
    },
    category: 'emotional_load',
    weightage: 1.3,
  },
  {
    id: 'w_q8_sleep',
    type: 'likert',
    section: 'emotional_state',
    question: 'I have trouble sleeping or feel constantly exhausted',
    description: 'This includes insomnia, nightmares, or feeling drained regardless of rest',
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
    id: 'w_q9_concentration',
    type: 'likert',
    section: 'emotional_state',
    question: 'I have difficulty concentrating, making decisions, or remembering things',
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
// SECTION 3: IDENTITY, AUTONOMY & SELF-WORTH
// ============================================================================

const identityAutonomyQuestions: LikertQuestion[] = [
  {
    id: 'w_q10_identity',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I feel like I\'ve lost touch with who I am outside of my relationships or roles',
    description: 'This includes losing your sense of identity, independence, or personal values',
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
    id: 'w_q11_autonomy',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I have little control over important decisions affecting my life',
    description: 'This includes finances, healthcare, relationships, or daily choices',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'I have full control',
      maxLabel: 'I have no control',
    },
    category: 'identity_erosion',
    weightage: 1.3,
  },
  {
    id: 'w_q12_worth',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I feel worthless, inadequate, or like I\'m never good enough',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Not at all',
      maxLabel: 'Constantly',
    },
    category: 'identity_erosion',
    weightage: 1.2,
  },
  {
    id: 'w_q13_guilt',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I feel constant guilt or responsibility for my partner\'s emotions or behavior',
    description: 'This includes feeling like you must fix their moods or prevent their anger',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Never',
      maxLabel: 'All the time',
    },
    category: 'identity_erosion',
    weightage: 1.2,
  },
  {
    id: 'w_q14_coping',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I have healthy ways to manage stress and take care of myself',
    description: 'This could include support networks, hobbies, therapy, self-care practices',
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
    id: 'w_q15_barriers',
    type: 'likert',
    section: 'stress_control_identity',
    question: 'I face barriers to leaving or changing my current situation',
    description: 'This includes financial dependence, children, housing, immigration status, etc.',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'No barriers',
      maxLabel: 'Severe barriers',
    },
    category: 'stress_control',
    weightage: 1.2,
  },
];

// ============================================================================
// SECTION 4: RELATIONSHIP DYNAMICS & PATTERNS
// ============================================================================

const relationshipDynamicsQuestions: BinaryQuestion[] = [
  {
    id: 'w_q16_control',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'My partner controls what I do, who I see, or how I spend time',
    description: 'This includes isolation, monitoring, or limiting your freedom',
    category: 'relationship_risk',
    weightage: 1.3,
  },
  {
    id: 'w_q17_criticism',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'I experience frequent criticism, put-downs, or emotional attacks',
    description: 'This includes name-calling, belittling, or public humiliation',
    category: 'relationship_risk',
    weightage: 1.2,
  },
  {
    id: 'w_q18_blame',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'My partner blames me for their problems or makes me responsible for their feelings',
    category: 'relationship_risk',
    weightage: 1.2,
  },
  {
    id: 'w_q19_communication',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'I cannot express my needs, feelings, or concerns without negative consequences',
    description: 'This includes being shut down, punished, or having concerns dismissed',
    category: 'relationship_risk',
    weightage: 1.2,
  },
  {
    id: 'w_q20_intimidation',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'My partner uses intimidation, threats, or aggression to get their way',
    description: 'This includes yelling, breaking things, threatening harm, or using physical presence',
    category: 'relationship_risk',
    weightage: 1.4,
  },
  {
    id: 'w_q21_support_network',
    type: 'binary',
    section: 'relationship_dynamics',
    question: 'I am cut off or discouraged from friends, family, or support systems',
    description: 'This includes feeling isolated or monitored when seeking outside help',
    category: 'relationship_risk',
    weightage: 1.2,
  },
];

// ============================================================================
// SECTION 5: TIMELINE & CHANGE DETECTION
// ============================================================================

const timelineChangeQuestions: TimelineQuestion[] = [
  {
    id: 'w_q22_emotional_timeline',
    type: 'timeline',
    section: 'timeline_change',
    question: 'When did you first notice these emotional or relationship difficulties?',
    category: 'timeline_modifier',
    weightage: 1.0,
  },
  {
    id: 'w_q23_relationship_timeline',
    type: 'timeline',
    section: 'timeline_change',
    question: 'When did concerning patterns in your relationship begin or worsen?',
    category: 'timeline_modifier',
    weightage: 0.9,
  },
  {
    id: 'w_q24_change_rate',
    type: 'timeline',
    section: 'timeline_change',
    question: 'How quickly have things been changing?',
    description: 'Rapid changes may indicate escalation; gradual changes suggest long-term patterns',
    category: 'timeline_modifier',
    weightage: 1.0,
  },
];

// ============================================================================
// SECTION 6: SAFETY & RISK CHECK
// ============================================================================

const safetyRiskQuestions: BinaryQuestion[] = [
  {
    id: 'w_q25_self_harm',
    type: 'binary',
    section: 'safety_risk',
    question: 'Have you thought about harming yourself or ending your life?',
    description: 'Your safety is the priority. Please answer honestly so we can connect you with help.',
    category: 'safety_flag',
    isSafetyFlag: true,
    weightage: 2.0,
  },
  {
    id: 'w_q26_physical_violence',
    type: 'binary',
    section: 'safety_risk',
    question: 'Has your partner physically hurt you, pushed you, or threatened physical violence?',
    description: 'This includes any unwanted physical contact, restraint, or intimidation',
    category: 'safety_flag',
    isSafetyFlag: true,
    weightage: 2.0,
  },
  {
    id: 'w_q27_sexual_coercion',
    type: 'binary',
    section: 'safety_risk',
    question: 'Have you experienced sexual coercion, assault, or unwanted sexual contact?',
    description: 'This includes pressure, force, or violation of consent',
    category: 'safety_flag',
    isSafetyFlag: true,
    weightage: 2.0,
  },
  {
    id: 'w_q28_escalation',
    type: 'binary',
    section: 'safety_risk',
    question: 'Do you feel your safety or your children\'s safety is at risk?',
    description: 'This includes fear of harm, danger, or threats',
    category: 'safety_flag',
    isSafetyFlag: true,
    weightage: 2.0,
  },
];

// ============================================================================
// COMPLETE WOMEN'S ASSESSMENT CONFIGURATION
// ============================================================================

export const WOMEN_ASSESSMENT_CONFIG: AssessmentConfig = {
  id: 'women-mlra-v1',
  version: '1.0.0',
  name: 'Women\'s Life & Relationship Assessment',
  description:
    'A comprehensive, trauma-informed assessment designed to help women understand emotional wellbeing, relationship patterns, safety, and access to support. Your responses are completely private.',

  questions: {
    personal_context: personalContextQuestions,
    emotional_state: emotionalStateQuestions,
    stress_control_identity: identityAutonomyQuestions,
    relationship_dynamics: relationshipDynamicsQuestions,
    timeline_change: timelineChangeQuestions,
    safety_risk: safetyRiskQuestions,
  },

  scoringRules: {
    categories: {
      emotional_load: {
        name: 'Emotional Wellbeing',
        description: 'Overall emotional stress, anxiety, fear, and mood concerns',
        questions: ['w_q4_overwhelm', 'w_q5_anxious', 'w_q6_mood', 'w_q7_fear', 'w_q8_sleep', 'w_q9_concentration'],
        weight: 1.0,
        severityThresholds: {
          low: 12,
          moderate: 18,
          elevated: 24,
          critical: 30,
        },
      },
      identity_erosion: {
        name: 'Identity & Autonomy',
        description: 'Loss of identity, control, self-worth, and barriers to change',
        questions: ['w_q10_identity', 'w_q11_autonomy', 'w_q12_worth', 'w_q13_guilt', 'w_q14_coping', 'w_q15_barriers'],
        weight: 1.1,
        severityThresholds: {
          low: 12,
          moderate: 18,
          elevated: 24,
          critical: 30,
        },
      },
      relationship_risk: {
        name: 'Relationship Safety',
        description: 'Control, criticism, intimidation, isolation, and communication patterns',
        questions: ['w_q16_control', 'w_q17_criticism', 'w_q18_blame', 'w_q19_communication', 'w_q20_intimidation', 'w_q21_support_network'],
        weight: 1.2,
        severityThresholds: {
          low: 2,
          moderate: 3,
          elevated: 4,
          critical: 6,
        },
      },
      stress_control: {
        name: 'Coping & Barriers',
        description: 'Access to coping strategies and barriers to seeking help or leaving',
        questions: ['w_q14_coping', 'w_q15_barriers'],
        weight: 0.9,
        severityThresholds: {
          low: 4,
          moderate: 6,
          elevated: 8,
          critical: 10,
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

    timelineModifiers: [
      {
        timelineOption: 'less_than_3_months',
        severityMultiplier: 1.5,
        description: 'Recent escalation (urgent concern)',
      },
      {
        timelineOption: '3_to_6_months',
        severityMultiplier: 1.3,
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
        description: 'Long-standing situation',
      },
      {
        timelineOption: 'unsure',
        severityMultiplier: 1.0,
        description: 'Timeline unclear',
      },
    ],
  },

  safetyResources: {
    crisis: [
      {
        name: 'National Domestic Violence Hotline',
        phone: '1-800-799-7233',
        textLine: 'Text START to 88788',
        website: 'https://www.thehotline.org',
        available: '24/7',
      },
      {
        name: 'National Sexual Assault Hotline (RAINN)',
        phone: '1-800-656-4673',
        website: 'https://www.rainn.org',
        available: '24/7',
      },
      {
        name: 'National Suicide Prevention Lifeline',
        phone: '988',
        website: 'https://988lifeline.org',
        available: '24/7',
      },
    ],
  },
};
