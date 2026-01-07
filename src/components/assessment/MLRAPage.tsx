/**
 * Men's Life & Relationship Assessment (MLRA) - Main Page
 *
 * Complete assessment flow with state management, question rendering,
 * scoring, and results display. Production-ready component.
 */

import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { MLRA_CONFIG } from '../../config/assessment.config';
import { scoreAssessment, categorizeResult } from '../../lib/scoring';
import { generateAssessmentResult } from '../../lib/results';
import { useAssessmentState, generateSessionId, getSectionDescription, SECTION_SEQUENCE } from '../../hooks/useAssessment';
import ProgressIndicator from './ProgressIndicator';
import ResultsDisplay from './ResultsDisplay';
import LikertQuestionComponent from '../questions/LikertQuestion';
import BinaryQuestionComponent from '../questions/BinaryQuestion';
import TimelineQuestionComponent from '../questions/TimelineQuestion';
import type { AssessmentResult, AssessmentQuestion } from '../../types/assessment';

interface MLRAPageProps {
  onResultsGenerated?: (result: AssessmentResult) => void;
}

const MLRAPage: React.FC<MLRAPageProps> = ({ onResultsGenerated }) => {
  // State
  const [sessionId] = useState(() => generateSessionId());
  const [assessmentStartTime] = useState(Date.now());
  const [showResults, setShowResults] = useState(false);
  const [assessmentResult, setAssessmentResult] = useState<AssessmentResult | null>(null);

  // Get all questions from config
  const allQuestions = useMemo(() => {
    return Object.values(MLRA_CONFIG.questions).flat();
  }, []);

  // Main assessment state hook
  const {
    currentSection,
    currentQuestion,
    currentQuestionIndex,
    sectionQuestions,
    responses,
    validationErrors,
    totalQuestions,
    completedQuestions,
    progressPercentage,
    currentSectionIndex,
    totalSections,
    isLastQuestion,
    isLastSection,
    isAssessmentComplete,
    recordResponse,
    goToNextQuestion,
    goToPreviousQuestion,
    jumpToSection,
  } = useAssessmentState({
    initialSection: 'personal_context',
    allQuestions,
    sectionSequence: SECTION_SEQUENCE,
  });

  // Handle next button
  const handleNext = useCallback(() => {
    if (!currentQuestion) return;

    // Skip validation for optional text questions
    if (
      currentQuestion.type === 'text' &&
      (currentQuestion as any).optional &&
      !responses[currentQuestion.id]?.response
    ) {
      goToNextQuestion();
      return;
    }

    // Check validation for other question types
    const currentResponse = responses[currentQuestion.id];
    if (!currentResponse && currentQuestion.type !== 'text') {
      // Validation error - this is handled by recordResponse
      return;
    }

    // Move to next question or section
    if (!isAssessmentComplete) {
      goToNextQuestion();
    } else {
      // Assessment complete - compute results
      handleCompleteAssessment();
    }
  }, [currentQuestion, responses, isAssessmentComplete, goToNextQuestion]);

  // Handle assessment completion and scoring
  const handleCompleteAssessment = useCallback(() => {
    // Convert responses to scoring format
    const responseData: Record<string, any> = {};
    Object.values(responses).forEach((response) => {
      responseData[response.questionId] = response.response;
    });

    // Score the assessment
    const scores = scoreAssessment(responseData, MLRA_CONFIG);

    // Categorize result
    const category = categorizeResult(scores, MLRA_CONFIG);

    // Generate complete result
    const result = generateAssessmentResult(
      sessionId,
      category,
      scores,
      responseData,
      assessmentStartTime,
      MLRA_CONFIG
    );

    setAssessmentResult(result);
    setShowResults(true);

    // Call callback if provided
    if (onResultsGenerated) {
      onResultsGenerated(result);
    }
  }, [responses, sessionId, assessmentStartTime, onResultsGenerated]);

  // Handle start over
  const handleStartOver = useCallback(() => {
    setShowResults(false);
    setAssessmentResult(null);
    // Reset assessment state - in a real app, you might use a provider or reset hook
    window.location.reload(); // Simple reset for now
  }, []);

  // Render current question
  const renderQuestion = () => {
    if (!currentQuestion) return null;

    const questionError = validationErrors[currentQuestion.id];
    const response = responses[currentQuestion.id]?.response;

    if (currentQuestion.type === 'likert') {
      return (
        <LikertQuestionComponent
          question={currentQuestion as any}
          response={response}
          onChange={(value) => recordResponse(currentQuestion.id, value)}
          error={questionError}
        />
      );
    }

    if (currentQuestion.type === 'binary') {
      const binaryQuestion = currentQuestion as any;
      return (
        <BinaryQuestionComponent
          question={binaryQuestion}
          response={response}
          onChange={(value) => recordResponse(currentQuestion.id, value)}
          error={questionError}
          isSafetyQuestion={binaryQuestion.isSafetyFlag}
        />
      );
    }

    if (currentQuestion.type === 'timeline') {
      return (
        <TimelineQuestionComponent
          question={currentQuestion as any}
          response={response}
          onChange={(value) => recordResponse(currentQuestion.id, value)}
          error={questionError}
        />
      );
    }

    if (currentQuestion.type === 'text') {
      return (
        <div className="text-question">
          <label htmlFor={currentQuestion.id} className="text-label">
            <h3>{currentQuestion.question}</h3>
            {(currentQuestion as any).placeholder && (
              <p className="text-placeholder">{(currentQuestion as any).placeholder}</p>
            )}
          </label>
          <input
            id={currentQuestion.id}
            type="text"
            placeholder={(currentQuestion as any).placeholder}
            value={response || ''}
            onChange={(e) => recordResponse(currentQuestion.id, e.target.value)}
            className={`text-input ${questionError ? 'error' : ''}`}
          />
          {questionError && <p className="error-message">{questionError}</p>}
        </div>
      );
    }

    return null;
  };

  // Show results if assessment is complete
  if (showResults && assessmentResult) {
    return (
      <div className="mlra-page results-view">
        <ResultsDisplay
          result={assessmentResult}
          onPrintClick={() => window.print()}
          onExportClick={() => {
            // In a real app, use a library like jsPDF
            console.log('Export to PDF');
          }}
          onStartOver={handleStartOver}
        />
      </div>
    );
  }

  // Show assessment form
  return (
    <div className="mlra-page assessment-view">
      <div className="assessment-container">
        {/* Header */}
        <div className="assessment-header">
          <h1>Men's Life & Relationship Assessment</h1>
          <p>
            A non-judgmental assessment to understand your emotional wellbeing, identity, and
            relationships. Your responses are anonymous and private.
          </p>
        </div>

        {/* Progress */}
        <ProgressIndicator
          currentSection={currentSection}
          totalSections={totalSections}
          completedSections={[]} // Track completed sections in real app
          progressPercentage={progressPercentage}
          onSectionClick={jumpToSection}
        />

        {/* Section Info */}
        <div className="section-info">
          <h2>
            Section {currentSectionIndex + 1} of {totalSections}: {getSectionDescription(currentSection)}
          </h2>
        </div>

        {/* Question */}
        <div className="question-container">{renderQuestion()}</div>

        {/* Navigation Buttons */}
        <div className="navigation-buttons">
          <button
            onClick={goToPreviousQuestion}
            disabled={currentSectionIndex === 0 && currentQuestionIndex === 0}
            className="nav-button previous"
          >
            ← Previous
          </button>

          <div className="question-counter">
            Question {completedQuestions + 1} of {totalQuestions}
          </div>

          <button onClick={handleNext} className="nav-button next primary">
            {isAssessmentComplete ? 'View Results' : 'Next →'}
          </button>
        </div>
      </div>

      <style jsx>{`
        .mlra-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          padding: 1.5rem;
        }

        .assessment-view .assessment-container {
          max-width: 700px;
          margin: 0 auto;
          background: white;
          border-radius: 12px;
          padding: 2rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.07);
        }

        .assessment-header {
          margin-bottom: 2rem;
          text-align: center;
        }

        .assessment-header h1 {
          font-size: 1.8rem;
          font-weight: 700;
          margin: 0 0 0.75rem 0;
          color: #1a202c;
        }

        .assessment-header p {
          font-size: 1rem;
          color: var(--color-text-light);
          margin: 0;
          line-height: 1.6;
        }

        .section-info h2 {
          font-size: 1.3rem;
          font-weight: 600;
          color: #2d3748;
          margin: 0 0 1.5rem 0;
        }

        .question-container {
          margin: 2rem 0;
          min-height: 300px;
        }

        .text-question {
          margin: 2rem 0;
        }

        .text-label {
          display: block;
        }

        .text-label h3 {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
          color: #1a202c;
        }

        .text-placeholder {
          font-size: 0.95rem;
          color: var(--color-text-light);
          margin: 0.5rem 0 0 0;
          font-style: italic;
        }

        .text-input {
          width: 100%;
          padding: 0.875rem 1rem;
          font-size: 1rem;
          border: 2px solid #cbd5e0;
          border-radius: 8px;
          margin: 1rem 0 0 0;
          font-family: inherit;
          transition: all 0.2s ease;
        }

        .text-input:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        .text-input.error {
          border-color: #c53030;
        }

        .error-message {
          color: #c53030;
          font-size: 0.875rem;
          margin-top: 0.5rem;
          padding: 0.5rem;
          background-color: #fff5f5;
          border-left: 3px solid #c53030;
          border-radius: 2px;
        }

        .navigation-buttons {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid #e2e8f0;
        }

        .nav-button {
          padding: 0.875rem 1.5rem;
          border: 2px solid #cbd5e0;
          background: white;
          color: #2d3748;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-button:hover:not(:disabled) {
          border-color: #667eea;
          background-color: #f0f4ff;
          color: #667eea;
        }

        .nav-button:focus {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .nav-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .nav-button.primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
        }

        .nav-button.primary:hover {
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }

        .question-counter {
          font-size: 0.95rem;
          color: var(--color-text-light);
          font-weight: 500;
        }

        .results-view {
          padding: 2rem 1.5rem;
        }

        /* Mobile responsiveness */
        @media (max-width: 640px) {
          .mlra-page {
            padding: 1rem;
          }

          .assessment-view .assessment-container {
            padding: 1.5rem;
            border-radius: 8px;
          }

          .assessment-header h1 {
            font-size: 1.5rem;
          }

          .navigation-buttons {
            flex-wrap: wrap;
          }

          .nav-button {
            flex: 1;
            min-width: 100px;
          }

          .question-counter {
            flex-basis: 100%;
            text-align: center;
            order: 3;
          }
        }
      `}</style>
    </div>
  );
};

export default MLRAPage;
