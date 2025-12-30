/**
 * Primary Reason Selector Component
 *
 * Step 2: Multi-select checklist for why the user is seeking help
 * Requires at least one selection
 */

import React from 'react';
import { PRIMARY_REASON_OPTIONS } from '../../config/assessment-flow.config';
import type { PrimaryReason } from '../../types/assessment-flow';

interface PrimaryReasonSelectorProps {
  selectedReasons?: PrimaryReason[];
  onChange: (reasons: PrimaryReason[]) => void;
  onNext: () => void;
  onPrevious: () => void;
  disabled?: boolean;
}

const PrimaryReasonSelector: React.FC<PrimaryReasonSelectorProps> = ({
  selectedReasons = [],
  onChange,
  onNext,
  onPrevious,
  disabled = false,
}) => {
  const handleToggleReason = (reason: PrimaryReason) => {
    if (selectedReasons.includes(reason)) {
      onChange(selectedReasons.filter((r) => r !== reason));
    } else {
      onChange([...selectedReasons, reason]);
    }
  };

  const handleNext = () => {
    if (selectedReasons.length === 0) {
      alert('Please select at least one reason to continue');
      return;
    }
    onNext();
  };

  return (
    <div className="primary-reason-selector">
      <fieldset
        className="reason-fieldset"
        disabled={disabled}
        aria-label="Select reasons for seeking help"
      >
        <legend className="reason-legend">
          <h2 className="step-heading">What's Going On?</h2>
          <p className="step-description">
            What brought you here today? Select all that apply. This helps us give you 
            more relevant guidance.
          </p>
        </legend>

        <div className="reason-grid">
          {PRIMARY_REASON_OPTIONS.map((option) => (
            <label
              key={option.value}
              className={`reason-card ${selectedReasons.includes(option.value) ? 'selected' : ''}`}
            >
              <input
                type="checkbox"
                name="primary-reasons"
                value={option.value}
                checked={selectedReasons.includes(option.value)}
                onChange={() => handleToggleReason(option.value)}
                aria-label={option.label}
                disabled={disabled}
                className="reason-checkbox"
              />
              <div className="reason-content">
                <span className="reason-label">{option.label}</span>
                <p className="reason-description">{option.description}</p>
              </div>
            </label>
          ))}
        </div>

        <div className="selection-info">
          <p className="selection-count">
            {selectedReasons.length === 0 ? 'Select at least one reason' : `${selectedReasons.length} selected`}
          </p>
        </div>
      </fieldset>

      <div className="step-navigation">
        <button
          onClick={onPrevious}
          disabled={disabled}
          className="nav-button secondary"
          aria-label="Go back to previous step"
        >
          ← Back
        </button>
        <button
          onClick={handleNext}
          disabled={selectedReasons.length === 0 || disabled}
          className="nav-button primary"
          aria-label="Continue to next step"
        >
          Continue →
        </button>
      </div>

      <style jsx>{`
        .primary-reason-selector {
          width: 100%;
        }

        .reason-fieldset {
          border: none;
          padding: 0;
          margin: 0;
        }

        .reason-fieldset:disabled {
          opacity: 0.6;
          pointer-events: none;
        }

        .reason-legend {
          padding: 0;
          margin: 0 0 2rem 0;
        }

        .step-heading {
          font-size: 1.75rem;
          font-weight: 700;
          margin: 0 0 0.5rem 0;
          color: #1a202c;
          line-height: 1.3;
        }

        .step-description {
          font-size: 1rem;
          color: #475569;
          margin: 0.75rem 0 0 0;
          line-height: 1.6;
        }

        .reason-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .reason-card {
          display: flex;
          gap: 0.75rem;
          padding: 1.25rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          background: white;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .reason-card:hover {
          border-color: #667eea;
          background-color: #f0f4ff;
          box-shadow: 0 2px 8px rgba(102, 126, 234, 0.15);
        }

        .reason-card:has(input:focus) {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .reason-card.selected {
          border-color: #667eea;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
        }

        .reason-checkbox {
          appearance: none;
          -webkit-appearance: none;
          width: 24px;
          height: 24px;
          min-width: 24px;
          border: 2px solid #cbd5e0;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 0.2rem;
        }

        .reason-checkbox:hover {
          border-color: #667eea;
        }

        .reason-checkbox:checked {
          border-color: #667eea;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .reason-checkbox:checked::after {
          content: '✓';
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: bold;
        }

        .reason-checkbox:focus {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .reason-checkbox:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .reason-content {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .reason-label {
          font-weight: 600;
          color: #1a202c;
          font-size: 1rem;
          line-height: 1.3;
        }

        .reason-description {
          font-size: 0.9rem;
          color: #64748b;
          margin: 0;
          line-height: 1.5;
        }

        .selection-info {
          padding: 1rem;
          background: #f0f4ff;
          border-radius: 8px;
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .selection-count {
          font-size: 0.95rem;
          color: #667eea;
          font-weight: 500;
          margin: 0;
        }

        .step-navigation {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          padding-top: 1.5rem;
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

        .nav-button.secondary:hover:not(:disabled) {
          border-color: #667eea;
          background-color: #f0f4ff;
          color: #667eea;
        }

        .nav-button.primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
        }

        .nav-button.primary:hover:not(:disabled) {
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
          transform: translateY(-1px);
        }

        .nav-button:focus {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .nav-button:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        @media (max-width: 640px) {
          .step-heading {
            font-size: 1.5rem;
          }

          .reason-grid {
            grid-template-columns: 1fr;
          }

          .reason-card {
            padding: 1rem;
          }

          .nav-button {
            flex: 1;
            min-width: 100px;
          }
        }
      `}</style>
    </div>
  );
};

export default PrimaryReasonSelector;
