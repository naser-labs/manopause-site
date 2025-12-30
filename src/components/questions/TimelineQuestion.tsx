/**
 * TimelineQuestion Component
 *
 * Renders a timeline selector for change detection questions
 * with clear labels and descriptions for each timeframe.
 */

import React from 'react';
import type { TimelineQuestion, TimelineOption } from '../../types/assessment';

interface TimelineQuestionComponentProps {
  question: TimelineQuestion;
  response?: TimelineOption;
  onChange: (value: TimelineOption) => void;
  error?: string;
  disabled?: boolean;
}

const TIMELINE_OPTIONS: { value: TimelineOption; label: string; description: string }[] = [
  {
    value: 'less_than_3_months',
    label: 'Within the last 3 months',
    description: 'Very recent change or onset (highest urgency)',
  },
  {
    value: '3_to_6_months',
    label: '3–6 months ago',
    description: 'Recent change (concerning)',
  },
  {
    value: '6_to_12_months',
    label: '6–12 months ago',
    description: 'Established for several months',
  },
  {
    value: 'over_1_year',
    label: 'Over a year ago',
    description: 'Long-standing pattern',
  },
  {
    value: 'gradual_change',
    label: 'Gradual change',
    description: 'Slow, progressive shift over time',
  },
  {
    value: 'no_change',
    label: 'No significant change',
    description: 'Feels about the same as before',
  },
];

const TimelineQuestionComponent: React.FC<TimelineQuestionComponentProps> = ({
  question,
  response,
  onChange,
  error,
  disabled = false,
}) => {
  return (
    <fieldset
      className="timeline-fieldset"
      disabled={disabled}
      aria-label={question.question}
      aria-describedby={error ? `error-${question.id}` : undefined}
    >
      <legend className="timeline-legend">
        <h3 className="timeline-question">{question.question}</h3>
        {question.description && <p className="timeline-description">{question.description}</p>}
      </legend>

      <div className="timeline-options" role="group">
        {TIMELINE_OPTIONS.map((option) => (
          <label
            key={option.value}
            className={`timeline-option ${response === option.value ? 'selected' : ''}`}
          >
            <input
              type="radio"
              name={question.id}
              value={option.value}
              checked={response === option.value}
              onChange={(e) => onChange(e.target.value as TimelineOption)}
              aria-label={option.label}
              disabled={disabled}
            />
            <div className="timeline-content">
              <span className="timeline-label">{option.label}</span>
              <span className="timeline-subtext">{option.description}</span>
            </div>
          </label>
        ))}
      </div>

      {error && (
        <div id={`error-${question.id}`} className="error-message" role="alert">
          {error}
        </div>
      )}

      <style jsx>{`
        .timeline-fieldset {
          border: none;
          padding: 0;
          margin: 2rem 0;
        }

        .timeline-fieldset:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .timeline-legend {
          padding: 0;
          margin: 0 0 1.5rem 0;
        }

        .timeline-question {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
          color: #1a202c;
          line-height: 1.4;
        }

        .timeline-description {
          font-size: 0.95rem;
          color: #718096;
          margin: 0.5rem 0 0 0;
          font-style: italic;
        }

        .timeline-options {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .timeline-option {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          padding: 0.9rem 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          background: white;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .timeline-option:hover {
          border-color: #4299e1;
          background-color: #ebf8ff;
        }

        .timeline-option input {
          appearance: none;
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          border: 2px solid #cbd5e0;
          border-radius: 50%;
          cursor: pointer;
          margin-top: 0.2rem;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .timeline-option input:focus {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .timeline-option input:checked {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-color: #5a67d8;
        }

        .timeline-option.selected {
          border-color: #667eea;
          background-color: #f0f4ff;
        }

        .timeline-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .timeline-label {
          font-weight: 700;
          color: #2d3748;
          font-size: 1rem;
        }

        .timeline-subtext {
          font-size: 0.9rem;
          color: #4a5568;
          line-height: 1.3;
        }

        .error-message {
          color: #c53030;
          font-size: 0.875rem;
          margin-top: 0.75rem;
          padding: 0.5rem;
          background-color: #fff5f5;
          border-left: 3px solid #c53030;
          border-radius: 2px;
        }

        @media (max-width: 480px) {
          .timeline-option {
            padding: 1rem;
          }

          .timeline-label {
            font-size: 0.95rem;
          }

          .timeline-subtext {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </fieldset>
  );
};

export default TimelineQuestionComponent;
