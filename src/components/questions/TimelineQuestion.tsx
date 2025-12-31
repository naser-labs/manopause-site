/**
 * Timeline Question Component
 * 
 * Renders a timeline selection for Section 5 "When did things start changing?"
 * Visual, accessible timeline picker for change detection questions
 */

import React from 'react';
import type { TimelineQuestion } from '../../types/assessment';

interface TimelineQuestionComponentProps {
  question: TimelineQuestion;
  response?: string;
  onChange: (value: string) => void;
  error?: string;
}

const TIMELINE_OPTIONS = [
  {
    value: 'weeks',
    label: 'Recent Weeks',
    description: 'Things changed within the past few weeks',
    color: '#c53030', // Red - recent/urgent
  },
  {
    value: 'months',
    label: '1-3 Months',
    description: 'Changes began in the last few months',
    color: '#dd6b20', // Orange
  },
  {
    value: 'six_to_twelve_months',
    label: '6-12 Months',
    description: 'Changes occurred over the past 6-12 months',
    color: '#d69e2e', // Yellow
  },
  {
    value: 'one_to_three_years',
    label: '1-3 Years',
    description: 'Long-standing pattern over years',
    color: '#38a169', // Green
  },
  {
    value: 'longer',
    label: '3+ Years',
    description: 'Very long-term ongoing situation',
    color: '#3182ce', // Blue
  },
  {
    value: 'not_sure',
    label: 'Not Sure',
    description: 'Hard to pinpoint when it started',
    color: '#718096', // Gray
  },
];

const TimelineQuestionComponent: React.FC<TimelineQuestionComponentProps> = ({
  question,
  response,
  onChange,
  error,
}) => {
  return (
    <div className="timeline-question">
      <div className="question-header">
        <h3 className="question-text">{question.question}</h3>
        {question.description && (
          <p className="question-description">{question.description}</p>
        )}
      </div>

      <div className="timeline-options" role="radiogroup" aria-labelledby="timeline-question">
        {TIMELINE_OPTIONS.map((option) => (
          <label
            key={option.value}
            className={`timeline-option ${response === option.value ? 'selected' : ''}`}
            style={{
              '--option-color': option.color,
            } as React.CSSProperties}
          >
            <input
              type="radio"
              name={question.id}
              value={option.value}
              checked={response === option.value}
              onChange={() => onChange(option.value)}
              className="timeline-radio"
            />
            <div className="timeline-card">
              <div className="timeline-indicator" />
              <div className="timeline-content">
                <strong className="timeline-label">{option.label}</strong>
                <p className="timeline-description">{option.description}</p>
              </div>
            </div>
          </label>
        ))}
      </div>

      {error && (
        <div className="error-message" role="alert">
          {error}
        </div>
      )}

      <style jsx>{`
        .timeline-question {
          margin: 2rem 0;
        }

        .question-header {
          margin-bottom: 1.5rem;
        }

        .question-text {
          font-size: 1.2rem;
          font-weight: 600;
          color: #1a202c;
          margin: 0 0 0.5rem 0;
        }

        .question-description {
          font-size: 0.95rem;
          color: #718096;
          margin: 0;
          line-height: 1.5;
        }

        .timeline-options {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .timeline-option {
          cursor: pointer;
          display: block;
          transition: all 0.2s ease;
        }

        .timeline-radio {
          position: absolute;
          opacity: 0;
          pointer-events: none;
        }

        .timeline-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1rem 1.25rem;
          background-color: #f7fafc;
          border: 2px solid #e2e8f0;
          border-radius: 10px;
          transition: all 0.2s ease;
        }

        .timeline-option:hover .timeline-card {
          border-color: #cbd5e0;
          background-color: #edf2f7;
        }

        .timeline-option.selected .timeline-card {
          border-color: var(--option-color);
          background-color: white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
        }

        .timeline-indicator {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: #cbd5e0;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .timeline-option.selected .timeline-indicator {
          background-color: var(--option-color);
          box-shadow: 0 0 0 4px rgba(var(--option-color-rgb), 0.2);
        }

        .timeline-content {
          flex: 1;
        }

        .timeline-label {
          display: block;
          font-size: 1.05rem;
          font-weight: 600;
          color: #2d3748;
          margin-bottom: 0.25rem;
        }

        .timeline-option.selected .timeline-label {
          color: var(--option-color);
        }

        .timeline-description {
          font-size: 0.9rem;
          color: #718096;
          margin: 0;
          line-height: 1.4;
        }

        .error-message {
          color: #c53030;
          font-size: 0.875rem;
          margin-top: 1rem;
          padding: 0.75rem 1rem;
          background-color: #fff5f5;
          border-left: 4px solid #c53030;
          border-radius: 4px;
        }

        /* Keyboard focus */
        .timeline-radio:focus + .timeline-card {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        /* Mobile responsiveness */
        @media (max-width: 640px) {
          .question-text {
            font-size: 1.1rem;
          }

          .timeline-card {
            padding: 0.875rem 1rem;
          }

          .timeline-label {
            font-size: 1rem;
          }

          .timeline-description {
            font-size: 0.85rem;
          }
        }
      `}</style>
    </div>
  );
};

export default TimelineQuestionComponent;
