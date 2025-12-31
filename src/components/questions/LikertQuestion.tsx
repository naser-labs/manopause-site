/**
 * LikertQuestion Component
 *
 * Renders a single Likert scale question (0-4) with descriptive labels
 * Fully accessible with ARIA labels and semantic HTML
 */

import React from 'react';
import type { LikertQuestion, LikertResponse } from '../../types/assessment';

interface LikertQuestionComponentProps {
  question: LikertQuestion;
  response?: LikertResponse;
  onChange: (value: LikertResponse) => void;
  error?: string;
  disabled?: boolean;
}

const LikertQuestionComponent: React.FC<LikertQuestionComponentProps> = ({
  question,
  response,
  onChange,
  error,
  disabled = false,
}) => {
  return (
    <fieldset
      className="likert-fieldset"
      disabled={disabled}
      aria-label={question.question}
      aria-describedby={error ? `error-${question.id}` : undefined}
    >
      <legend className="likert-legend">
        <h3 className="likert-question">{question.question}</h3>
        {question.description && <p className="likert-description">{question.description}</p>}
      </legend>

      <div className="likert-scale" role="group">
        {/* Scale labels at top */}
        <div className="likert-labels">
          <span className="likert-label-min">{question.scale.minLabel}</span>
          <span className="likert-label-max">{question.scale.maxLabel}</span>
        </div>

        {/* Radio buttons */}
        <div className="likert-options">
          {[0, 1, 2, 3, 4].map((value) => (
            <label key={value} className={`likert-option ${response === value ? 'selected' : ''}`}>
              <input
                type="radio"
                name={question.id}
                value={value}
                checked={response === value}
                onChange={(e) => onChange(Number(e.target.value) as LikertResponse)}
                aria-label={`${question.scale.minLabel} to ${question.scale.maxLabel}: ${value}`}
                disabled={disabled}
              />
              <span className="likert-label">{value}</span>
            </label>
          ))}
        </div>
      </div>

      {error && (
        <div id={`error-${question.id}`} className="error-message" role="alert">
          {error}
        </div>
      )}

      <style jsx>{`
        .likert-fieldset {
          border: none;
          padding: 0;
          margin: 2rem 0;
        }

        .likert-fieldset:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .likert-legend {
          padding: 0;
          margin: 0 0 1.5rem 0;
        }

        .likert-question {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
          color: #1a202c;
          line-height: 1.4;
        }

        .likert-description {
          font-size: 0.95rem;
          color: #718096;
          margin: 0.5rem 0 0 0;
          font-style: italic;
        }

        .likert-scale {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .likert-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: #4a5568;
          padding: 0 0.5rem;
          margin-bottom: 0.5rem;
        }

        .likert-label-min {
          text-align: left;
        }

        .likert-label-max {
          text-align: right;
        }

        .likert-options {
          display: flex;
          justify-content: space-between;
          gap: 0.75rem;
        }

        .likert-option {
          display: flex;
          flex-direction: column;
          align-items: center;
          cursor: pointer;
          flex: 1;
        }

        .likert-option input {
          appearance: none;
          -webkit-appearance: none;
          width: 44px;
          height: 44px;
          border: 2px solid #cbd5e0;
          border-radius: 50%;
          cursor: pointer;
          background: white;
          transition: all 0.2s ease;
          margin: 0 0 0.5rem 0;
        }

        .likert-option input:hover {
          border-color: #4299e1;
          background-color: #ebf8ff;
        }

        .likert-option input:focus {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .likert-option input:checked {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-color: #5a67d8;
          color: white;
        }

        .likert-option.selected .likert-label {
          font-weight: 700;
          color: #667eea;
        }

        .likert-label {
          font-weight: 600;
          font-size: 0.95rem;
          color: #2d3748;
          transition: color 0.2s ease;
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
          .likert-options {
            flex-wrap: wrap;
            gap: 0.5rem;
          }

          .likert-option input {
            width: 40px;
            height: 40px;
            font-size: 0.85rem;
          }

          .likert-question {
            font-size: 1rem;
          }
        }
      `}</style>
    </fieldset>
  );
};

export default LikertQuestionComponent;
