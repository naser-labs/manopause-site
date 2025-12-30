/**
 * Progress Indicator Component
 *
 * Shows assessment progress with section navigation
 * Responsive design that works on mobile and desktop
 */

import React from 'react';
import type { AssessmentSection } from '../../types/assessment';
import { SECTION_SEQUENCE, getSectionDisplayName } from '../../hooks/useAssessment';

interface ProgressIndicatorProps {
  currentSection: AssessmentSection;
  totalSections: number;
  completedSections: AssessmentSection[];
  progressPercentage: number;
  onSectionClick?: (section: AssessmentSection) => void;
}

const ProgressIndicator: React.FC<ProgressIndicatorProps> = ({
  currentSection,
  totalSections,
  completedSections,
  progressPercentage,
  onSectionClick,
}) => {
  const currentSectionIndex = SECTION_SEQUENCE.indexOf(currentSection);

  return (
    <div className="progress-container">
      {/* Overall progress bar */}
      <div className="progress-bar-wrapper">
        <div className="progress-label">
          <span>Assessment Progress</span>
          <span className="progress-percent">{progressPercentage}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercentage}%` }} />
        </div>
      </div>

      {/* Section navigation */}
      <div className="section-steps">
        {SECTION_SEQUENCE.map((section, index) => {
          const isCompleted = completedSections.includes(section);
          const isCurrent = section === currentSection;
          const isAccessible = index <= currentSectionIndex + 1; // Can access current and next

          return (
            <button
              key={section}
              onClick={() => onSectionClick?.(section)}
              disabled={!onSectionClick || !isAccessible}
              className={`step-button ${isCurrent ? 'current' : ''} ${isCompleted ? 'completed' : ''} ${
                !isAccessible ? 'locked' : ''
              }`}
              aria-current={isCurrent ? 'step' : undefined}
              aria-label={`${getSectionDisplayName(section)} - ${isCompleted ? 'Completed' : isCurrent ? 'Current' : 'Not started'}`}
              title={getSectionDisplayName(section)}
            >
              <span className="step-number">{index + 1}</span>
              <span className="step-name">{getSectionDisplayName(section)}</span>
              {isCompleted && <span className="step-check">✓</span>}
            </button>
          );
        })}
      </div>

      <style jsx>{`
        .progress-container {
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          padding: 1.5rem;
          border-radius: 12px;
          margin-bottom: 2rem;
        }

        .progress-bar-wrapper {
          margin-bottom: 1.5rem;
        }

        .progress-label {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.75rem;
          font-size: 0.95rem;
          font-weight: 600;
          color: #2d3748;
        }

        .progress-percent {
          color: #667eea;
          font-weight: 700;
        }

        .progress-bar {
          width: 100%;
          height: 8px;
          background-color: #cbd5e0;
          border-radius: 4px;
          overflow: hidden;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
          transition: width 0.3s ease;
          border-radius: 4px;
        }

        .section-steps {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          justify-content: center;
        }

        .step-button {
          position: relative;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 0.875rem;
          background: white;
          border: 2px solid #cbd5e0;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.2s ease;
          font-size: 0.85rem;
          font-weight: 500;
          color: #4a5568;
        }

        .step-button:hover:not(:disabled) {
          border-color: #667eea;
          background-color: #f0f4ff;
          color: #667eea;
        }

        .step-button:focus {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .step-button.current {
          border-color: #667eea;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          font-weight: 600;
        }

        .step-button.completed {
          border-color: #48bb78;
          background-color: #f0fff4;
          color: #22543d;
        }

        .step-button.completed .step-check {
          display: inline-block;
          color: #48bb78;
          font-weight: bold;
        }

        .step-button:disabled {
          cursor: not-allowed;
          opacity: 0.5;
        }

        .step-button.locked {
          background-color: #f7fafc;
          border-color: #e2e8f0;
          color: #a0aec0;
        }

        .step-number {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.3);
          font-weight: 700;
          font-size: 0.8rem;
        }

        .step-button.completed .step-number {
          background-color: #48bb78;
          color: white;
        }

        .step-button.current .step-number {
          background-color: rgba(255, 255, 255, 0.4);
        }

        .step-name {
          display: none;
        }

        .step-check {
          display: none;
        }

        /* Mobile responsiveness */
        @media (max-width: 640px) {
          .progress-container {
            padding: 1rem;
            margin-bottom: 1.5rem;
          }

          .section-steps {
            gap: 0.375rem;
          }

          .step-button {
            padding: 0.5rem 0.625rem;
            font-size: 0.8rem;
          }

          .step-number {
            width: 18px;
            height: 18px;
            font-size: 0.75rem;
          }
        }

        /* Tablet and above - show section names */
        @media (min-width: 768px) {
          .step-name {
            display: inline;
          }

          .section-steps {
            justify-content: space-around;
          }

          .step-button {
            flex: 1;
            min-width: 120px;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
};

export default ProgressIndicator;
