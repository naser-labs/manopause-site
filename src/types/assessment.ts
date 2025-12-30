/**
 * Men's Life & Relationship Assessment Type Definitions
 * 
 * Comprehensive type system for the MLRA assessment engine,
 * including response tracking, scoring, and result categorization.
 */

// ============================================================================
// ASSESSMENT QUESTIONS & RESPONSES
// ============================================================================

/**
 * Likert scale response (0-4 scale for emotional/mental state questions)
 * 0: Not at all / Never
 * 1: Rarely / A little
 * 2: Sometimes / Moderately
 * 3: Often / Quite a bit
 * 4: Always / Extremely
 */
export type LikertResponse = 0 | 1 | 2 | 3 | 4;

/**
 * Binary response with "Unsure" option for relationship dynamics
 */
export type BinaryResponse = 'yes' | 'no' | 'unsure';

/**
 * Timeline selection for change detection
 */
export type TimelineOption = 
  | 'less_than_3_months'
  | '3_to_6_months'
  | '6_to_12_months'
  | 'over_1_year'
  | 'gradual_change'
  | 'no_change';

/**
 * Question type for assessment structure
 */
export type QuestionType = 'likert' | 'binary' | 'text' | 'timeline' | 'checkbox';

// ============================================================================
// QUESTION CONFIGURATION
// ============================================================================

/**
 * Likert scale question for emotional/mental state assessment
 */
export interface LikertQuestion {
  id: string;
  type: 'likert';
  section: AssessmentSection;
  question: string;
  description?: string;
  scale: {
    min: 0;
    max: 4;
    minLabel: string;
    maxLabel: string;
  };
  category: string; // For scoring: e.g., "emotional_load", "identity_erosion"
  weightage?: number; // Default 1.0
}

/**
 * Binary yes/no/unsure question for relationship dynamics
 */
export interface BinaryQuestion {
  id: string;
  type: 'binary';
  section: AssessmentSection;
  question: string;
  description?: string;
  category: string;
  isSafetyFlag?: boolean; // If yes, triggers safety check logic
  weightage?: number;
}

/**
 * Timeline question for change detection
 */
export interface TimelineQuestion {
  id: string;
  type: 'timeline';
  section: AssessmentSection;
  question: string;
  description?: string;
  category: string;
  weightage?: number;
}

/**
 * Text input question for personal context
 */
export interface TextQuestion {
  id: string;
  type: 'text';
  section: AssessmentSection;
  question: string;
  placeholder?: string;
  optional?: boolean;
}

/**
 * Checkbox question for multiple selection
 */
export interface CheckboxQuestion {
  id: string;
  type: 'checkbox';
  section: AssessmentSection;
  question: string;
  options: string[];
  category: string;
  maxSelections?: number;
}

/**
 * Union type for any question in assessment
 */
export type AssessmentQuestion = 
  | LikertQuestion 
  | BinaryQuestion 
  | TimelineQuestion 
  | TextQuestion 
  | CheckboxQuestion;

// ============================================================================
// ASSESSMENT SECTIONS
// ============================================================================

export type AssessmentSection = 
  | 'personal_context'
  | 'emotional_state'
  | 'stress_control_identity'
  | 'relationship_dynamics'
  | 'timeline_change'
  | 'safety_risk';

export const SECTION_SEQUENCE: AssessmentSection[] = [
  'personal_context',
  'emotional_state',
  'stress_control_identity',
  'relationship_dynamics',
  'timeline_change',
  'safety_risk'
];

// ============================================================================
// USER RESPONSES
// ============================================================================

/**
 * Single question response
 */
export interface QuestionResponse {
  questionId: string;
  response: LikertResponse | BinaryResponse | TimelineOption | string | string[];
  timestamp: number;
}

/**
 * Complete assessment response set
 */
export interface AssessmentResponse {
  sessionId: string;
  startedAt: number;
  completedAt?: number;
  responses: Record<string, QuestionResponse>;
  isAnonymous: boolean;
  demographics?: {
    ageRange?: string;
    relationshipStatus?: string;
    children?: string;
  };
}

// ============================================================================
// SCORING SYSTEM
// ============================================================================

/**
 * Category score tracking
 */
export interface CategoryScore {
  name: string;
  score: number; // 0-100 normalized
  raw: number;
  maxPossible: number;
  percentile: number;
  severity: 'low' | 'moderate' | 'elevated' | 'critical';
}

/**
 * Composite assessment scores
 */
export interface AssessmentScores {
  emotionalLoad: CategoryScore;
  identityErosion: CategoryScore;
  relationshipRisk: CategoryScore;
  stressControl: CategoryScore;
  safetyFlags: {
    hasCriticalRisk: boolean;
    criticalItems: string[];
    safetyNotes: string[];
  };
}

// ============================================================================
// RESULTS & CATEGORIZATION
// ============================================================================

/**
 * Result category for assessment outcome
 */
export type ResultCategory = 
  | 'stable_strained'
  | 'identity_erosion'
  | 'high_relationship_risk'
  | 'critical_emotional_risk';

/**
 * Recommended next steps and resources
 */
export interface RecommendedPath {
  category: ResultCategory;
  priority: 'immediate' | 'high' | 'standard';
  actions: string[];
  resources: Resource[];
  validationMessage: string;
  followUpPeriod?: string;
}

/**
 * Resource recommendation
 */
export interface Resource {
  type: 'professional' | 'self_help' | 'support' | 'reading';
  title: string;
  description: string;
  link?: string;
  icon?: string;
}

/**
 * Complete assessment result
 */
export interface AssessmentResult {
  sessionId: string;
  category: ResultCategory;
  scores: AssessmentScores;
  
  // Result summary
  summaryHeadline: string;
  summaryText: string;
  keyFindings: string[];
  
  // Recommended path
  recommendedPath: RecommendedPath;
  
  // Timeline insights
  timelineInsights: string;
  changeIndicators: string[];
  
  // Safety information
  isSafetyRisk: boolean;
  safetyRecommendation?: string;
  
  // Metadata
  generatedAt: number;
  assessmentDurationSeconds: number;
}

// ============================================================================
// UI STATE
// ============================================================================

/**
 * Assessment progress state
 */
export interface AssessmentState {
  currentSection: AssessmentSection;
  currentQuestionIndex: number;
  totalQuestions: number;
  completedSections: AssessmentSection[];
  responses: Record<string, QuestionResponse>;
  isValid: boolean;
  validationErrors: Record<string, string>;
}

/**
 * UI progress context
 */
export interface ProgressContext {
  section: AssessmentSection;
  sectionNumber: number;
  totalSections: number;
  percentComplete: number;
  questionsInSection: number;
  currentQuestionInSection: number;
}

// ============================================================================
// CONFIGURATION
// ============================================================================

/**
 * Complete assessment configuration
 */
export interface AssessmentConfig {
  id: string;
  version: string;
  name: string;
  description: string;
  questions: Record<AssessmentSection, AssessmentQuestion[]>;
  scoringRules: ScoringRules;
  resultCategories: Record<ResultCategory, ResultCategoryConfig>;
}

/**
 * Scoring rules configuration
 */
export interface ScoringRules {
  categories: Record<string, CategoryScoringRule>;
  thresholds: SeverityThresholds;
  timelineModifiers: TimelineModifier[];
}

/**
 * Individual category scoring rule
 */
export interface CategoryScoringRule {
  name: string;
  description: string;
  questions: string[]; // Question IDs
  weight: number;
  severityThresholds: {
    low: number;
    moderate: number;
    elevated: number;
    critical: number;
  };
}

/**
 * Severity thresholds for categorization
 */
export interface SeverityThresholds {
  emotionalLoad: Record<'low' | 'moderate' | 'elevated' | 'critical', number>;
  identityErosion: Record<'low' | 'moderate' | 'elevated' | 'critical', number>;
  relationshipRisk: Record<'low' | 'moderate' | 'elevated' | 'critical', number>;
}

/**
 * Timeline-based severity modifier
 */
export interface TimelineModifier {
  timelineOption: TimelineOption;
  severityMultiplier: number;
  description: string;
}

/**
 * Result category configuration
 */
export interface ResultCategoryConfig {
  category: ResultCategory;
  scoreRanges: {
    emotional: [number, number];
    identity: [number, number];
    relationship: [number, number];
  };
  headline: string;
  description: string;
  validationMessage: string;
  recommendedActions: string[];
}
