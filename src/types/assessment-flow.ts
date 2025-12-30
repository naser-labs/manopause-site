/**
 * Assessment Flow Type Definitions
 * 
 * Extended types for persona-aware, multi-step assessment with branching
 */

// ============================================================================
// PERSONA & FLOW TYPES
// ============================================================================

/**
 * User persona - determines assessment branch and question content
 */
export type AssessmentPersona = 
  | 'man'
  | 'woman'
  | 'parent_or_teen_supporter'
  | 'supporting_someone_else'
  | 'prefer_not_to_say';

/**
 * Primary reason for seeking help (multi-select)
 */
export type PrimaryReason =
  | 'relationship_conflict'
  | 'divorce_separation'
  | 'parenting_teen_conflict'
  | 'work_stress_burnout'
  | 'mood_depression_anxiety'
  | 'fatigue_low_energy'
  | 'body_composition'
  | 'libido_sexual_health'
  | 'hormone_concerns'
  | 'not_sure';

/**
 * Intensity level assessment
 */
export type IntensityLevel = 'low' | 'medium' | 'high';

/**
 * Timeframe for change detection
 */
export type ChangeTimeframe =
  | 'weeks'
  | 'months'
  | 'six_to_twelve_months'
  | 'one_to_three_years'
  | 'longer'
  | 'not_sure';

/**
 * Self-harm/safety risk response
 */
export type SafetyRiskResponse = 'yes' | 'no' | 'unsure';

// ============================================================================
// ASSESSMENT FLOW STATE
// ============================================================================

/**
 * Complete flow state for new assessment
 */
export interface AssessmentFlowState {
  // Step 0: Optional crisis gate
  isSafeImmediate?: boolean;

  // Step 1: Persona selection
  persona?: AssessmentPersona;

  // Step 2: Primary reasons (multi-select)
  primaryReasons?: PrimaryReason[];

  // Step 3: Intensity & safety
  intensity?: IntensityLevel;
  hasHarmThoughts?: SafetyRiskResponse;
  hasHarmFromOthers?: SafetyRiskResponse;

  // Step 4: Timeframe
  changeTimeframe?: ChangeTimeframe;

  // Step 5: Symptoms (persona-specific questions)
  // ... will be captured in main response object

  // Step 6: Results
  // ... generated after completion
}

// ============================================================================
// ASSESSMENT STEP DEFINITIONS
// ============================================================================

/**
 * Unique identifier for assessment steps in new flow
 */
export type AssessmentFlowStep =
  | 'crisis_gate'
  | 'persona_selection'
  | 'primary_reasons'
  | 'intensity_safety'
  | 'timeframe'
  | 'symptoms_context'
  | 'results';

/**
 * Configuration for an assessment step UI
 */
export interface StepConfig {
  id: AssessmentFlowStep;
  title: string;
  description: string;
  estimatedSeconds: number;
  required: boolean;
  skippable?: boolean;
}

// ============================================================================
// WOMEN'S ASSESSMENT SPECIFIC
// ============================================================================

/**
 * Female health & lifecycle context
 */
export interface WomenSpecificContext {
  menstrualCyclePhase?: 'menstruating' | 'follicular' | 'ovulation' | 'luteal' | 'irregular' | 'not_cycling';
  perimenopauseSymptoms?: string[]; // hot flashes, night sweats, mood shifts, etc.
  pregnancyPostpartum?: 'pregnant' | 'postpartum_0_12mo' | 'not_applicable';
}

/**
 * Men's health context (low testosterone, sleep quality, training recovery)
 */
export interface MenSpecificContext {
  energyLevel?: 'very_low' | 'low' | 'average' | 'high' | 'very_high';
  trainingRecovery?: 'poor' | 'fair' | 'good' | 'excellent';
  muscleGain?: 'losing' | 'stable' | 'slowly_gaining' | 'rapidly_gaining';
}

// ============================================================================
// RESULT PERSONALIZATION
// ============================================================================

/**
 * Persona-specific result tailoring
 */
export interface PersonaizedResult {
  persona: AssessmentPersona;
  primaryReasons: PrimaryReason[];
  personalizedHeadline: string;
  personalizedDescription: string;
  personalizedActions: string[];
  personalizedResourceTypes: ('article' | 'professional' | 'community' | 'self_help')[];
}

// ============================================================================
// VALIDATION & PROGRESS
// ============================================================================

/**
 * Flow validation state
 */
export interface FlowValidation {
  step: AssessmentFlowStep;
  isValid: boolean;
  errors: Record<string, string>;
}

/**
 * Progress tracking for new flow
 */
export interface FlowProgress {
  completedSteps: AssessmentFlowStep[];
  currentStep: AssessmentFlowStep;
  totalSteps: number;
  percentComplete: number;
  estimatedTimeRemaining: number;
}
