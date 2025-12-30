/**
 * Assessment React Hooks and Utilities
 *
 * Custom hooks for managing assessment state, responses, and progression
 */

import { useState, useCallback, useMemo } from 'react';
import type {
  AssessmentState,
  AssessmentSection,
  QuestionResponse,
  AssessmentQuestion,
} from '../types/assessment';

// ============================================================================
// SECTION SEQUENCE
// ============================================================================

/**
 * Order of assessment sections
 */
export const SECTION_SEQUENCE: AssessmentSection[] = [
  'personal_context',
  'emotional_state',
  'stress_control_identity',
  'relationship_dynamics',
  'timeline_change',
  'safety_risk'
];

// ============================================================================
// SESSION MANAGEMENT
// ============================================================================

/**
 * Generate unique session ID for anonymous tracking
 */
export function generateSessionId(): string {
  return `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Store assessment progress in localStorage
 */
export function saveAssessmentProgress(
  sessionId: string,
  responses: Record<string, QuestionResponse>
): void {
  try {
    const data = {
      sessionId,
      responses,
      savedAt: Date.now(),
    };
    localStorage.setItem(`mlra_progress_${sessionId}`, JSON.stringify(data));
  } catch (e) {
    console.warn('Could not save assessment progress', e);
  }
}

/**
 * Restore assessment progress from localStorage
 */
export function restoreAssessmentProgress(sessionId: string): Record<string, QuestionResponse> | null {
  try {
    const data = localStorage.getItem(`mlra_progress_${sessionId}`);
    if (!data) return null;
    const parsed = JSON.parse(data);
    return parsed.responses || null;
  } catch (e) {
    console.warn('Could not restore assessment progress', e);
    return null;
  }
}

/**
 * Clear assessment progress from localStorage
 */
export function clearAssessmentProgress(sessionId: string): void {
  try {
    localStorage.removeItem(`mlra_progress_${sessionId}`);
  } catch (e) {
    console.warn('Could not clear assessment progress', e);
  }
}

// ============================================================================
// RESPONSE VALIDATION
// ============================================================================

/**
 * Validate a question response based on question type
 */
export function validateResponse(
  response: any,
  question: AssessmentQuestion
): { isValid: boolean; error?: string } {
  if (question.type === 'text') {
    const textQuestion = question as any;
    if (textQuestion.optional) return { isValid: true };
    if (!response || response.trim().length === 0) {
      return { isValid: false, error: 'This field is required' };
    }
    return { isValid: true };
  }

  if (question.type === 'likert') {
    if (response === null || response === undefined) {
      return { isValid: false, error: 'Please select a response' };
    }
    if (typeof response !== 'number' || response < 0 || response > 4) {
      return { isValid: false, error: 'Invalid response' };
    }
    return { isValid: true };
  }

  if (question.type === 'binary') {
    if (!response || !['yes', 'no', 'unsure'].includes(response)) {
      return { isValid: false, error: 'Please select an option' };
    }
    return { isValid: true };
  }

  if (question.type === 'timeline') {
    if (!response) {
      return { isValid: false, error: 'Please select a timeframe' };
    }
    return { isValid: true };
  }

  if (question.type === 'checkbox') {
    if (!Array.isArray(response) || response.length === 0) {
      return { isValid: false, error: 'Please select at least one option' };
    }
    const checkboxQuestion = question as any;
    if (checkboxQuestion.maxSelections && response.length > checkboxQuestion.maxSelections) {
      return {
        isValid: false,
        error: `Please select no more than ${checkboxQuestion.maxSelections} options`,
      };
    }
    return { isValid: true };
  }

  return { isValid: true };
}

// ============================================================================
// PROGRESS CALCULATION
// ============================================================================

/**
 * Calculate percentage complete for progress indicator
 */
export function calculateProgressPercentage(
  currentSection: AssessmentSection,
  currentQuestionIndex: number,
  totalQuestions: number
): number {
  if (totalQuestions === 0) return 0;
  const answered = Object.values(currentSection || {}).flat().length;
  return Math.round((answered / totalQuestions) * 100);
}

/**
 * Get section display name
 */
export function getSectionDisplayName(section: AssessmentSection): string {
  const names: Record<AssessmentSection, string> = {
    personal_context: 'Personal Context',
    emotional_state: 'Emotional & Mental State',
    stress_control_identity: 'Stress, Control & Identity',
    relationship_dynamics: 'Relationship Dynamics',
    timeline_change: 'Timeline & Change Detection',
    safety_risk: 'Safety & Risk Check',
  };
  return names[section];
}

/**
 * Get section description
 */
export function getSectionDescription(section: AssessmentSection): string {
  const descriptions: Record<AssessmentSection, string> = {
    personal_context: 'Tell us about your life situation',
    emotional_state: 'How are you feeling emotionally?',
    stress_control_identity: 'Your sense of self and control',
    relationship_dynamics: 'Your relationships and connections',
    timeline_change: 'When did things start changing?',
    safety_risk: 'Critical safety questions',
  };
  return descriptions[section];
}

// ============================================================================
// CUSTOM HOOK: USE ASSESSMENT STATE
// ============================================================================

interface UseAssessmentStateProps {
  initialSection?: AssessmentSection;
  allQuestions: AssessmentQuestion[];
  sectionSequence: AssessmentSection[];
}

/**
 * Main hook for managing assessment state and navigation
 */
export function useAssessmentState({
  initialSection = 'personal_context',
  allQuestions,
  sectionSequence,
}: UseAssessmentStateProps) {
  const [currentSection, setCurrentSection] = useState<AssessmentSection>(initialSection);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [responses, setResponses] = useState<Record<string, QuestionResponse>>({});
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});

  // Get questions for current section
  const sectionQuestions = useMemo(() => {
    return allQuestions.filter((q) => q.section === currentSection);
  }, [allQuestions, currentSection]);

  // Get current question
  const currentQuestion = useMemo(() => {
    return sectionQuestions[currentQuestionIndex];
  }, [sectionQuestions, currentQuestionIndex]);

  // Calculate progress
  const totalQuestions = useMemo(() => {
    return allQuestions.filter((q) => q.type !== 'text' || !(q as any).optional).length;
  }, [allQuestions]);

  const completedQuestions = useMemo(() => {
    return Object.values(responses).filter(
      (r) => {
        const question = allQuestions.find((q) => q.id === r.questionId);
        return question && (question.type !== 'text' || !(question as any).optional);
      }
    ).length;
  }, [responses, allQuestions]);

  const progressPercentage = Math.round((completedQuestions / Math.max(1, totalQuestions)) * 100);

  // Response management
  const recordResponse = useCallback(
    (questionId: string, response: any) => {
      // Validate response
      const question = allQuestions.find((q) => q.id === questionId);
      if (!question) return false;

      const validation = validateResponse(response, question);
      if (!validation.isValid) {
        setValidationErrors((prev) => ({
          ...prev,
          [questionId]: validation.error || 'Invalid response',
        }));
        return false;
      }

      // Clear error if valid
      setValidationErrors((prev) => {
        const updated = { ...prev };
        delete updated[questionId];
        return updated;
      });

      // Record response
      setResponses((prev) => ({
        ...prev,
        [questionId]: {
          questionId,
          response,
          timestamp: Date.now(),
        },
      }));

      return true;
    },
    [allQuestions]
  );

  // Navigation
  const goToNextQuestion = useCallback(() => {
    if (currentQuestionIndex < sectionQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      return true;
    }

    // Move to next section
    const currentSectionIndex = sectionSequence.indexOf(currentSection);
    if (currentSectionIndex < sectionSequence.length - 1) {
      const nextSection = sectionSequence[currentSectionIndex + 1];
      setCurrentSection(nextSection);
      setCurrentQuestionIndex(0);
      return true;
    }

    // Assessment complete
    return false;
  }, [currentQuestionIndex, sectionQuestions.length, currentSection, sectionSequence]);

  const goToPreviousQuestion = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
      return true;
    }

    // Move to previous section
    const currentSectionIndex = sectionSequence.indexOf(currentSection);
    if (currentSectionIndex > 0) {
      const prevSection = sectionSequence[currentSectionIndex - 1];
      const prevSectionQuestions = allQuestions.filter((q) => q.section === prevSection);
      setCurrentSection(prevSection);
      setCurrentQuestionIndex(prevSectionQuestions.length - 1);
      return true;
    }

    return false;
  }, [currentQuestionIndex, currentSection, sectionSequence, allQuestions]);

  const jumpToSection = useCallback((section: AssessmentSection) => {
    setCurrentSection(section);
    setCurrentQuestionIndex(0);
  }, []);

  // Get current section index and info
  const currentSectionIndex = sectionSequence.indexOf(currentSection);
  const totalSections = sectionSequence.length;
  const isLastQuestion = currentQuestionIndex === sectionQuestions.length - 1;
  const isLastSection = currentSectionIndex === totalSections - 1;
  const isAssessmentComplete = isLastQuestion && isLastSection;

  return {
    // State
    currentSection,
    currentQuestion,
    currentQuestionIndex,
    sectionQuestions,
    responses,
    validationErrors,

    // Progress
    totalQuestions,
    completedQuestions,
    progressPercentage,
    currentSectionIndex,
    totalSections,
    isLastQuestion,
    isLastSection,
    isAssessmentComplete,

    // Actions
    recordResponse,
    goToNextQuestion,
    goToPreviousQuestion,
    jumpToSection,
  };
}
