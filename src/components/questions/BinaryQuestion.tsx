/**
 * BinaryQuestion Component
 *
 * Renders Yes/No/Unsure question for relationship dynamics and safety checks
 * Large touch targets for mobile accessibility
 */

import React from 'react';
import type { BinaryQuestion, BinaryResponse } from '../../types/assessment';

interface BinaryQuestionComponentProps {
  question: BinaryQuestion;
  response?: BinaryResponse;
  onChange: (value: BinaryResponse) => void;
  error?: string;
  disabled?: boolean;
  isSafetyQuestion?: boolean;
}

const BinaryQuestionComponent: React.FC<BinaryQuestionComponentProps> = ({
  question,
  response,
  onChange,
  error,
  disabled = false,
  isSafetyQuestion = false,
}) => {
  return (
    <fieldset
      className={`binary-fieldset ${isSafetyQuestion ? 'safety-question' : ''}`}
      disabled={disabled}
      aria-label={question.question}
      aria-describedby={error ? `error-${question.id}` : undefined}
    >
      <legend className="binary-legend">
        <h3 className="binary-question">{question.question}</h3>
        {question.description && <p className="binary-description">{question.description}</p>}
        {isSafetyQuestion && (
          <p className="safety-note">Your answer to this question is important for your safety</p>
        )}
      </legend>

      <div className="binary-options" role="group">
        {(['yes', 'no', 'unsure'] as BinaryResponse[]).map((option) => (
          <label key={option} className={`binary-option ${response === option ? 'selected' : ''}`}>
            <input
              type="radio"
              name={question.id}
              value={option}
              checked={response === option}
              onChange={(e) => onChange(e.target.value as BinaryResponse)}
              aria-label={
                option === 'yes'
                  ? 'Yes'
                  : option === 'no'
                    ? 'No'
                    : 'Not sure / Does not apply'
              }
              disabled={disabled}
            />
            <span className="binary-label">
              {option === 'yes' && '✓ Yes'}
              {option === 'no' && '✗ No'}
              {option === 'unsure' && '? Unsure'}
            </span>
          </label>
        ))}
      </div>

      {error && (
        <div id={`error-${question.id}`} className="error-message" role="alert">
          {error}
        </div>
      )}

      <style jsx>{`
        .binary-fieldset {
          border: none;
          padding: 0;
          margin: 2rem 0;
        }

        .binary-fieldset:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .binary-fieldset.safety-question {
          padding: 1.25rem;
          border-left: 4px solid #c53030;
          background-color: #fff5f5;
          border-radius: 4px;
        }

        .binary-legend {
          padding: 0;
          margin: 0 0 1.5rem 0;
        }

        .binary-question {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
          color: #1a202c;
          line-height: 1.4;
        }

        .binary-description {
          font-size: 0.95rem;
          color: #718096;
          margin: 0.5rem 0 0 0;
          font-style: italic;
        }

        .safety-note {
          font-size: 0.9rem;
          color: #c53030;
          font-weight: 500;
          margin: 0.75rem 0 0 0;
        }

        .binary-options {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .binary-option {
          display: flex;
          align-items: center;
          cursor: pointer;
          padding: 0.75rem 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          transition: all 0.2s ease;
          background: white;
        }

        .binary-option:hover {
          border-color: #4299e1;
          background-color: #ebf8ff;
        }

        .binary-option input {
          appearance: none;
          -webkit-appearance: none;
          width: 24px;
          height: 24px;
          border: 2px solid #cbd5e0;
          border-radius: 50%;
          cursor: pointer;
          background: white;
          margin-right: 1rem;
          flex-shrink: 0;
          transition: all 0.2s ease;
        }

        .binary-option input:focus {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .binary-option input:checked {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-color: #5a67d8;
        }

        .binary-option.selected {
          border-color: #667eea;
          background-color: #f0f4ff;
        }

        .binary-label {
          font-weight: 600;
          font-size: 1rem;
          color: #2d3748;
          cursor: pointer;
        }

        .binary-option.selected .binary-label {
          color: #667eea;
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

        /* Mobile responsiveness */
        @media (max-width: 480px) {
          .binary-option {
            padding: 1rem;
          }

          .binary-label {
            font-size: 0.95rem;
          }
        }
      `}</style>
    </fieldset>
  );
};

export default BinaryQuestionComponent;
