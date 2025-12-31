/**
 * Intensity & Safety Step Component
 *
 * Step 3: Assess current intensity level and critical safety concerns
 * Non-medical screening for self-harm and harm from others
 */

import React from 'react';
import type { IntensityLevel, SafetyRiskResponse } from '../../types/assessment-flow';

interface IntensitySafetyStepProps {
  intensity?: IntensityLevel;
  hasHarmThoughts?: SafetyRiskResponse;
  hasHarmFromOthers?: SafetyRiskResponse;
  onChange: (updates: {
    intensity?: IntensityLevel;
    hasHarmThoughts?: SafetyRiskResponse;
    hasHarmFromOthers?: SafetyRiskResponse;
  }) => void;
  onNext: () => void;
  onPrevious: () => void;
  disabled?: boolean;
}

const INTENSITY_OPTIONS = [
  { value: 'low' as const, label: 'Low', description: 'Manageable, not urgent' },
  { value: 'medium' as const, label: 'Medium', description: 'Significant but I\'m coping' },
  { value: 'high' as const, label: 'High', description: 'Very difficult, urgent support needed' },
];

const IntensitySafetyStep: React.FC<IntensitySafetyStepProps> = ({
  intensity,
  hasHarmThoughts,
  hasHarmFromOthers,
  onChange,
  onNext,
  onPrevious,
  disabled = false,
}) => {
  const isComplete = intensity && hasHarmThoughts && hasHarmFromOthers;

  const handleNext = () => {
    if (!isComplete) {
      alert('Please answer all questions to continue');
      return;
    }
    
    // If high-risk responses, show warning but allow continuation
    if (hasHarmThoughts === 'yes' || hasHarmFromOthers === 'yes') {
      const confirmed = window.confirm(
        'We recognize you\'re in a difficult situation. Crisis resources will be available in your results. Click OK to continue.'
      );
      if (!confirmed) return;
    }

    onNext();
  };

  return (
    <div className="intensity-safety-step">
      <div className="step-header">
        <h2 className="step-heading">How Are You Right Now?</h2>
        <p className="step-description">
          These questions help us understand the urgency of your situation and ensure we 
          give you appropriate resources.
        </p>
      </div>

      <fieldset className="intensity-fieldset" disabled={disabled}>
        <legend className="section-legend">
          <h3>What's the intensity level right now?</h3>
          <p className="section-description">Choose the option that best reflects where you are:</p>
        </legend>

        <div className="intensity-options">
          {INTENSITY_OPTIONS.map((option) => (
            <label
              key={option.value}
              className={`intensity-option ${intensity === option.value ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="intensity"
                value={option.value}
                checked={intensity === option.value}
                onChange={(e) => onChange({ intensity: e.target.value as IntensityLevel })}
                disabled={disabled}
              />
              <div className="intensity-content">
                <span className="intensity-label">{option.label}</span>
                <span className="intensity-description">{option.description}</span>
              </div>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="safety-fieldset" disabled={disabled}>
        <legend className="section-legend">
          <h3>Have you thought about harming yourself?</h3>
          <p className="section-description">
            This is important for your safety. Please answer honestly. There's no judgment here.
          </p>
        </legend>

        <div className="safety-options">
          {['yes', 'no', 'unsure'].map((value) => (
            <label
              key={`harm-thoughts-${value}`}
              className={`safety-option ${hasHarmThoughts === value ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="harm-thoughts"
                value={value}
                checked={hasHarmThoughts === value}
                onChange={(e) => onChange({ hasHarmThoughts: e.target.value as SafetyRiskResponse })}
                disabled={disabled}
              />
              <span className="option-label">
                {value === 'yes'
                  ? 'Yes, I have'
                  : value === 'no'
                  ? 'No, I haven\'t'
                  : 'I\'m not sure'}
              </span>
            </label>
          ))}
        </div>

        {hasHarmThoughts === 'yes' && (
          <div className="safety-callout">
            <strong>Please reach out for support:</strong>
            <ul>
              <li><strong>National Suicide Prevention Lifeline:</strong> 988 (US, call or text)</li>
              <li><strong>Crisis Text Line:</strong> Text HOME to 741741</li>
              <li><strong>International Association for Suicide Prevention:</strong> iasp.info/resources/Crisis_Centres</li>
            </ul>
            <p>Professional support is available and can help. You don't have to face this alone.</p>
          </div>
        )}
      </fieldset>

      <fieldset className="safety-fieldset" disabled={disabled}>
        <legend className="section-legend">
          <h3>Is there risk of harm from your partner or someone else?</h3>
          <p className="section-description">
            This includes physical, emotional, or financial harm or threats.
          </p>
        </legend>

        <div className="safety-options">
          {['yes', 'no', 'unsure'].map((value) => (
            <label
              key={`harm-from-others-${value}`}
              className={`safety-option ${hasHarmFromOthers === value ? 'selected' : ''}`}
            >
              <input
                type="radio"
                name="harm-from-others"
                value={value}
                checked={hasHarmFromOthers === value}
                onChange={(e) => onChange({ hasHarmFromOthers: e.target.value as SafetyRiskResponse })}
                disabled={disabled}
              />
              <span className="option-label">
                {value === 'yes'
                  ? 'Yes, I\'m concerned'
                  : value === 'no'
                  ? 'No, I\'m safe'
                  : 'I\'m not sure'}
              </span>
            </label>
          ))}
        </div>

        {hasHarmFromOthers === 'yes' && (
          <div className="safety-callout">
            <strong>Resources for safety and support:</strong>
            <ul>
              <li><strong>National Domestic Violence Hotline:</strong> 1-800-799-7233 (US)</li>
              <li><strong>Text "START" to:</strong> 88788</li>
              <li><strong>Hotline Chat:</strong> thehotline.org</li>
            </ul>
            <p>You deserve support. Help is available, and planning for safety is possible.</p>
          </div>
        )}
      </fieldset>

      <div className="step-navigation">
        <button
          onClick={onPrevious}
          disabled={disabled}
          className="nav-button secondary"
        >
          ← Back
        </button>
        <button
          onClick={handleNext}
          disabled={!isComplete || disabled}
          className="nav-button primary"
        >
          Continue →
        </button>
      </div>

      <style jsx>{`
        .intensity-safety-step {
          width: 100%;
        }

        .step-header {
          margin-bottom: 2rem;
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
          margin: 0;
          line-height: 1.6;
        }

        fieldset {
          border: none;
          padding: 1.5rem;
          margin: 1.5rem 0;
          background: #f8fafc;
          border-radius: 10px;
          border-left: 4px solid #667eea;
        }

        fieldset:disabled {
          opacity: 0.6;
          pointer-events: none;
        }

        .section-legend {
          padding: 0;
          margin: 0 0 1.5rem 0;
        }

        .section-legend h3 {
          font-size: 1.2rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
          color: #1a202c;
        }

        .section-description {
          font-size: 0.95rem;
          color: #64748b;
          margin: 0;
          line-height: 1.5;
        }

        .intensity-options,
        .safety-options {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .intensity-option,
        .safety-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          background: white;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .intensity-option:hover,
        .safety-option:hover {
          border-color: #667eea;
          background-color: #f0f4ff;
        }

        .intensity-option.selected,
        .safety-option.selected {
          border-color: #667eea;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
        }

        input[type='radio'] {
          appearance: none;
          -webkit-appearance: none;
          width: 20px;
          height: 20px;
          border: 2px solid #cbd5e0;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        input[type='radio']:checked {
          border-color: #667eea;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }

        input[type='radio']:focus {
          outline: 2px solid #3182ce;
          outline-offset: 2px;
        }

        .intensity-content {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .intensity-label {
          font-weight: 600;
          color: #1a202c;
          font-size: 1rem;
        }

        .intensity-description {
          font-size: 0.9rem;
          color: #64748b;
        }

        .option-label {
          font-weight: 500;
          color: #1a202c;
          font-size: 0.95rem;
        }

        .safety-callout {
          margin-top: 1rem;
          padding: 1rem;
          background: #fef2f2;
          border-left: 4px solid #dc2626;
          border-radius: 6px;
        }

        .safety-callout strong {
          color: #7f1d1d;
        }

        .safety-callout ul {
          margin: 0.75rem 0 0 0;
          padding-left: 1.5rem;
        }

        .safety-callout li {
          color: #7f1d1d;
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
          line-height: 1.5;
        }

        .safety-callout p {
          margin-top: 0.75rem;
          color: #7f1d1d;
          font-size: 0.9rem;
        }

        .step-navigation {
          display: flex;
          justify-content: space-between;
          gap: 1rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e2e8f0;
          margin-top: 2rem;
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

          fieldset {
            padding: 1rem;
          }

          .nav-button {
            flex: 1;
            min-width: 80px;
            padding: 0.75rem 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default IntensitySafetyStep;
