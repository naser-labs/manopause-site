/**
 * Extended Assessment Configuration with Persona Branching
 * 
 * Supports both men's and women's assessments with persona-aware flow
 * Structured for easy maintenance and extensibility
 */

import type {
  AssessmentConfig,
  AssessmentQuestion,
  LikertQuestion,
  BinaryQuestion,
  TimelineQuestion,
} from '../types/assessment';
import type {
  AssessmentPersona,
  StepConfig,
  AssessmentFlowStep,
} from '../types/assessment-flow';

// ============================================================================
// STEP CONFIGURATIONS - Shared across personas
// ============================================================================

export const PERSONA_SELECTION_STEP: StepConfig = {
  id: 'persona_selection',
  title: 'About You',
  description: 'Let us know who you are so we can tailor this to your situation',
  estimatedSeconds: 30,
  required: true,
};

export const PRIMARY_REASONS_STEP: StepConfig = {
  id: 'primary_reasons',
  title: 'What\'s Going On',
  description: 'What brought you here today? (Select all that apply)',
  estimatedSeconds: 45,
  required: true,
};

export const INTENSITY_SAFETY_STEP: StepConfig = {
  id: 'intensity_safety',
  title: 'How Are You Right Now',
  description: 'We need to understand your current wellbeing and safety',
  estimatedSeconds: 60,
  required: true,
};

export const TIMEFRAME_STEP: StepConfig = {
  id: 'timeframe',
  title: 'Timeline',
  description: 'When did things start changing?',
  estimatedSeconds: 30,
  required: true,
};

export const SYMPTOMS_STEP: StepConfig = {
  id: 'symptoms_context',
  title: 'More About Your Situation',
  description: 'Help us understand the specifics so we can give better guidance',
  estimatedSeconds: 120,
  required: true,
};

export const RESULTS_STEP: StepConfig = {
  id: 'results',
  title: 'Your Results',
  description: 'Personalized guidance and resources',
  estimatedSeconds: 60,
  required: true,
};

/**
 * New flow step sequence
 */
export const NEW_FLOW_STEP_SEQUENCE: AssessmentFlowStep[] = [
  'persona_selection',
  'primary_reasons',
  'intensity_safety',
  'timeframe',
  'symptoms_context',
  'results',
];

// ============================================================================
// MEN'S ASSESSMENT - Persona-specific questions
// ============================================================================

const menSymptomQuestions: LikertQuestion[] = [
  {
    id: 'men_sleep',
    type: 'likert',
    section: 'emotional_state',
    question: 'I have trouble sleeping, wake frequently, or feel exhausted',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Sleep is fine',
      maxLabel: 'Severe sleep issues',
    },
    category: 'emotional_load',
    weightage: 1.1,
  },
  {
    id: 'men_irritability',
    type: 'likert',
    section: 'emotional_state',
    question: 'I feel irritable, short-tempered, or quick to anger',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Not at all',
      maxLabel: 'Very often',
    },
    category: 'emotional_load',
    weightage: 1.2,
  },
  {
    id: 'men_libido',
    type: 'likert',
    section: 'emotional_state',
    question: 'I\'ve noticed a change in my sexual desire or function',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'No change',
      maxLabel: 'Significant decline',
    },
    category: 'emotional_load',
    weightage: 1.0,
  },
  {
    id: 'men_training_recovery',
    type: 'likert',
    section: 'emotional_state',
    question: 'My body doesn\'t recover from exercise/training like it used to',
    description: 'Includes muscle soreness, fatigue, or strength plateaus',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Recovery is fine',
      maxLabel: 'Recovery is very slow',
    },
    category: 'emotional_load',
    weightage: 1.0,
  },
  {
    id: 'men_energy',
    type: 'likert',
    section: 'emotional_state',
    question: 'My energy levels are low compared to before',
    description: 'Persistent fatigue, lack of motivation, feeling flat',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Energy is good',
      maxLabel: 'Constant exhaustion',
    },
    category: 'emotional_load',
    weightage: 1.2,
  },
  {
    id: 'men_mood',
    type: 'likert',
    section: 'emotional_state',
    question: 'I feel depressed, anxious, unmotivated, or emotionally numb',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Mood is stable',
      maxLabel: 'Severe mood changes',
    },
    category: 'emotional_load',
    weightage: 1.2,
  },
  {
    id: 'men_body_composition',
    type: 'likert',
    section: 'emotional_state',
    question: 'I\'ve noticed unwanted changes in body composition (weight gain, muscle loss)',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'No change',
      maxLabel: 'Significant change',
    },
    category: 'emotional_load',
    weightage: 1.0,
  },
];

// ============================================================================
// WOMEN'S ASSESSMENT - Persona-specific questions
// ============================================================================

const womenSymptomQuestions: LikertQuestion[] = [
  {
    id: 'women_sleep',
    type: 'likert',
    section: 'emotional_state',
    question: 'I have trouble sleeping, wake frequently, or feel exhausted',
    description: 'This may include night sweats or difficulty falling asleep',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Sleep is fine',
      maxLabel: 'Severe sleep issues',
    },
    category: 'emotional_load',
    weightage: 1.2,
  },
  {
    id: 'women_mood_swings',
    type: 'likert',
    section: 'emotional_state',
    question: 'I experience mood swings, irritability, or emotional intensity',
    description: 'Changes that feel disproportionate or come out of nowhere',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Mood is stable',
      maxLabel: 'Frequent mood shifts',
    },
    category: 'emotional_load',
    weightage: 1.2,
  },
  {
    id: 'women_hot_flashes',
    type: 'likert',
    section: 'emotional_state',
    question: 'I experience hot flashes, night sweats, or temperature regulation issues',
    description: 'Sudden heat, sweating, flushing, or chills',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'No symptoms',
      maxLabel: 'Frequent and disruptive',
    },
    category: 'emotional_load',
    weightage: 1.1,
  },
  {
    id: 'women_cycle_changes',
    type: 'likert',
    section: 'emotional_state',
    question: 'My menstrual cycle has become irregular or unpredictable',
    description: 'Changes in timing, flow, or pattern (if still cycling)',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Regular cycle',
      maxLabel: 'Very irregular',
    },
    category: 'emotional_load',
    weightage: 1.1,
  },
  {
    id: 'women_libido',
    type: 'likert',
    section: 'emotional_state',
    question: 'I\'ve noticed changes in sexual desire, arousal, or pleasure',
    description: 'May include physical discomfort or decreased interest',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'No change',
      maxLabel: 'Significant decline',
    },
    category: 'emotional_load',
    weightage: 1.0,
  },
  {
    id: 'women_depression_anxiety',
    type: 'likert',
    section: 'emotional_state',
    question: 'I feel depressed, anxious, or emotionally fragile',
    description: 'Low mood, worry, feeling overwhelmed, or emotional sensitivity',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Emotionally stable',
      maxLabel: 'Severe depression/anxiety',
    },
    category: 'emotional_load',
    weightage: 1.2,
  },
  {
    id: 'women_brain_fog',
    type: 'likert',
    section: 'emotional_state',
    question: 'I experience brain fog, memory problems, or difficulty concentrating',
    description: 'Forgetfulness, word-finding issues, or mental clarity problems',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'Clear thinking',
      maxLabel: 'Significant cognitive issues',
    },
    category: 'emotional_load',
    weightage: 1.1,
  },
  {
    id: 'women_body_changes',
    type: 'likert',
    section: 'emotional_state',
    question: 'I\'ve noticed physical changes (weight, skin, joint pain, energy)',
    description: 'Weight gain, skin changes, aches, or general discomfort',
    scale: {
      min: 0,
      max: 4,
      minLabel: 'No change',
      maxLabel: 'Significant changes',
    },
    category: 'emotional_load',
    weightage: 1.0,
  },
];

// ============================================================================
// IMPORT MEN'S ORIGINAL CONFIG
// ============================================================================

// Import the original MLRA_CONFIG to use as base
import { MLRA_CONFIG } from './assessment.config';

/**
 * Renamed original men's config
 */
export const MLRA_CONFIG_MEN = MLRA_CONFIG;

// ============================================================================
// CREATE WOMEN'S CONFIG
// ============================================================================

/**
 * Women's Assessment Configuration
 */
export const MLRA_CONFIG_WOMEN: AssessmentConfig = {
  id: 'mlra-women-v1',
  version: '1.0.0',
  name: 'Women\'s Life & Relationship Assessment',
  description:
    'A comprehensive, non-judgmental assessment designed to help women understand their emotional wellbeing, relationships, and physical health—including hormonal and life-stage factors. Responses are anonymous by default.',

  questions: {
    personal_context: MLRA_CONFIG.questions.personal_context, // Reuse text questions
    emotional_state: womenSymptomQuestions,
    stress_control_identity: MLRA_CONFIG.questions.stress_control_identity, // Reuse identity questions
    relationship_dynamics: MLRA_CONFIG.questions.relationship_dynamics, // Reuse relationship questions
    timeline_change: MLRA_CONFIG.questions.timeline_change, // Reuse timeline questions
    safety_risk: MLRA_CONFIG.questions.safety_risk, // Reuse safety questions
  },

  scoringRules: MLRA_CONFIG.scoringRules, // Reuse scoring for consistency
  resultCategories: MLRA_CONFIG.resultCategories, // Reuse categories
};

// ============================================================================
// PERSONA TO CONFIG MAPPING
// ============================================================================

/**
 * Get assessment config based on selected persona
 */
export function getAssessmentConfigForPersona(persona: AssessmentPersona): AssessmentConfig {
  switch (persona) {
    case 'woman':
      return MLRA_CONFIG_WOMEN;
    case 'man':
    case 'parent_or_teen_supporter':
    case 'supporting_someone_else':
    case 'prefer_not_to_say':
    default:
      return MLRA_CONFIG_MEN;
  }
}

// ============================================================================
// PERSONA OPTION DEFINITIONS
// ============================================================================

export const PERSONA_OPTIONS = [
  {
    value: 'man' as const,
    label: 'I\'m a man',
    description: 'Get guidance tailored to men\'s health, relationships, and unique challenges',
    icon: '👨',
  },
  {
    value: 'woman' as const,
    label: 'I\'m a woman',
    description: 'Get guidance that accounts for hormonal health, life-stage factors, and women\'s experiences',
    icon: '👩',
  },
  {
    value: 'parent_or_teen_supporter' as const,
    label: 'I\'m supporting a child or teen',
    description: 'Understanding behavioral changes, school issues, gaming, peer conflict',
    icon: '👪',
  },
  {
    value: 'supporting_someone_else' as const,
    label: 'I\'m supporting someone else',
    description: 'Managing your own wellbeing while helping a partner, family member, or friend',
    icon: '🤝',
  },
  {
    value: 'prefer_not_to_say' as const,
    label: 'Prefer not to say',
    description: 'You\'ll still get helpful guidance (uses general assessment)',
    icon: '❓',
  },
];

// ============================================================================
// PRIMARY REASON DEFINITIONS
// ============================================================================

export const PRIMARY_REASON_OPTIONS = [
  {
    value: 'relationship_conflict' as const,
    label: 'Relationship/Partner conflict',
    description: 'Arguments, tension, or communication problems with a partner',
  },
  {
    value: 'divorce_separation' as const,
    label: 'Divorce/Separation stress',
    description: 'Managing the aftermath or ongoing conflict around separation',
  },
  {
    value: 'parenting_teen_conflict' as const,
    label: 'Parenting stress / teen conflict',
    description: 'Struggles with children, teenagers, or family dynamics',
  },
  {
    value: 'work_stress_burnout' as const,
    label: 'Work stress / burnout',
    description: 'Job demands, boss conflict, feeling overwhelmed at work',
  },
  {
    value: 'mood_depression_anxiety' as const,
    label: 'Mood issues (depressed/anxious/irritable)',
    description: 'Low mood, anxiety, emotional intensity, or emotional numbness',
  },
  {
    value: 'fatigue_low_energy' as const,
    label: 'Fatigue / low energy / sleep issues',
    description: 'Persistent tiredness, poor sleep quality, or exhaustion',
  },
  {
    value: 'body_composition' as const,
    label: 'Body composition / weight changes',
    description: 'Unwanted weight gain, muscle loss, or physical changes',
  },
  {
    value: 'libido_sexual_health' as const,
    label: 'Libido / sexual health concerns',
    description: 'Changes in sexual desire, arousal, or function',
  },
  {
    value: 'hormone_concerns' as const,
    label: 'Hormone-related concerns',
    description: 'Suspected low T, peri/menopause symptoms, or thyroid-like symptoms',
  },
  {
    value: 'not_sure' as const,
    label: 'Not sure / I just feel off',
    description: 'Something doesn\'t feel right, but you can\'t pinpoint exactly what',
  },
];
