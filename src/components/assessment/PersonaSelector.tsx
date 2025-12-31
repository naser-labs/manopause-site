/**
 * Persona Selector Component
 *
 * Step 1: Let users choose who they are (man, woman, parent, supporter, prefer not to say)
 * Accessible radio buttons with clear descriptions
 */

import React from 'react';
import { PERSONA_OPTIONS } from '../../config/assessment-flow.config';
import type { AssessmentPersona } from '../../types/assessment-flow';

interface PersonaSelectorProps {
  selectedPersona?: AssessmentPersona;
  onChange: (persona: AssessmentPersona) => void;
  onNext: () => void;
  disabled?: boolean;
}

const PersonaSelector: React.FC<PersonaSelectorProps> = ({
  selectedPersona,
  onChange,
  onNext,
  disabled = false,
}) => {
  const handleNext = () => {
    if (!selectedPersona) {
      alert('Please select an option to continue');
      return;
    }
    onNext();
  };

  return (
    <div className="persona-selector">
      <fieldset
        className="persona-fieldset"
        disabled={disabled}
        aria-label="Choose who you are"
      >
        <legend className="persona-legend">
          <h2 className="step-heading">About You</h2>
          <p className="step-description">
            Let us know who you are so we can tailor this assessment to your situation.
            Your answer is confidential and helps us give you more relevant guidance.
          </p>
        </legend>

        <div className="persona-options" role="group">
          {PERSONA_OPTIONS.map((option) => (
            <label
              key={option.value}
              className={`persona-card ${selectedPersona === option.value ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="persona"
                value={option.value}
                checked={selectedPersona === option.value}
                onChange={(e) => onChange(e.target.value as AssessmentPersona)}
                aria-label={option.label}
                disabled={disabled}
                className="persona-radio"
              />
              <div className="persona-content">
                <span className="persona-icon">{option.icon}</span>
                <div className="persona-text">
                  <span className="persona-label">{option.label}</span>
                  <p className="persona-description">{option.description}</p>
                </div>
              </div>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="step-navigation">
        <button
          onClick={handleNext}
          disabled={!selectedPersona || disabled}
          className="nav-button primary"
          aria-label="Continue to next step"
        >
          Continue →
        </button>
      </div>

      <style jsx>{`
        .persona-selector {
          width: 100%;
        }

        .persona-fieldset {
          border: none;
          padding: 0;
          margin: 0;
        }

        .persona-fieldset:disabled {
          opacity: 0.6;
          pointer-events: none;
        }

        .persona-legend {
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

        .persona-options {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .persona-card {
          display: flex;
          gap: 1rem;
          padding: 1.25rem;
          border: 2px solid #e2e8f0;
          border-radius: 12px;
          background: white;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .persona-card:hover {
          border-color: #667eea;
          background-color: #f0f4ff;
          box-shadow: 0 2px 8px rgba(102, 126, 234, 0.15);
        }

        .persona-card:has(input:focus) {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .persona-card.selected {
          border-color: #667eea;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
        }

        .persona-radio {
          appearance: none;
          -webkit-appearance: none;
          width: 24px;
          height: 24px;
          min-width: 24px;
          border: 2px solid #cbd5e0;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 0.2rem;
        }

        .persona-radio:hover {
          border-color: #667eea;
        }

        .persona-radio:checked {
          border-color: #667eea;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        .persona-radio:focus {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .persona-radio:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .persona-content {
          display: flex;
          gap: 0.75rem;
          flex: 1;
          align-items: flex-start;
        }

        .persona-icon {
          font-size: 1.5rem;
          min-width: 1.5rem;
          text-align: center;
        }

        .persona-text {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .persona-label {
          font-weight: 600;
          color: #1a202c;
          font-size: 1.05rem;
          line-height: 1.3;
        }

        .persona-description {
          font-size: 0.95rem;
          color: #64748b;
          margin: 0;
          line-height: 1.5;
        }

        .step-navigation {
          display: flex;
          justify-content: flex-end;
          padding-top: 1.5rem;
          border-top: 1px solid #e2e8f0;
        }

        .nav-button {
          padding: 0.875rem 2rem;
          border: none;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .nav-button.primary {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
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

          .persona-card {
            padding: 1rem;
          }

          .persona-content {
            gap: 0.75rem;
          }

          .persona-icon {
            font-size: 1.25rem;
          }

          .persona-label {
            font-size: 1rem;
          }

          .persona-description {
            font-size: 0.9rem;
          }
        }
      `}</style>
    </div>
  );
};

export default PersonaSelector;
