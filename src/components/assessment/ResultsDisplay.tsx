/**
 * Results Display Component
 *
 * Displays assessment results with validation messages,
 * scoring breakdown, and personalized next steps.
 * Design is validating, non-judgmental, and action-oriented.
 */

import React from 'react';
import type { AssessmentResult } from '../../types/assessment';

interface ResultsDisplayProps {
  result?: AssessmentResult | null;
  onPrintClick?: () => void;
  onExportClick?: () => void;
  onStartOver?: () => void;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({
  result,
  onPrintClick,
  onExportClick,
  onStartOver,
}) => {
  // Guard: If no result data, show fallback UI
  if (!result) {
    return (
      <div className="results-container">
        <div className="no-results-fallback">
          <h1>No Assessment Results Found</h1>
          <p>
            It looks like you haven't completed an assessment yet, or your results have expired.
          </p>
          <a href="/for-men/assessment/" className="cta-button">
            Take the Assessment
          </a>
        </div>

        <style jsx>{`
          .results-container {
            max-width: 900px;
            margin: 0 auto;
            padding: 2rem;
          }
          .no-results-fallback {
            text-align: center;
            padding: 4rem 2rem;
            background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
            border-radius: 12px;
            border: 2px dashed #cbd5e0;
          }
          .no-results-fallback h1 {
            font-size: 1.75rem;
            font-weight: 700;
            margin: 0 0 1rem 0;
            color: #2d3748;
          }
          .no-results-fallback p {
            font-size: 1.05rem;
            color: #718096;
            margin: 0 0 2rem 0;
            line-height: 1.6;
          }
          .cta-button {
            display: inline-block;
            padding: 0.875rem 2rem;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            font-size: 1rem;
            font-weight: 600;
            border-radius: 8px;
            text-decoration: none;
            transition: all 0.2s ease;
          }
          .cta-button:hover {
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
            transform: translateY(-1px);
          }
        `}</style>
      </div>
    );
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'stable_strained':
        return '#ecc94b';
      case 'identity_erosion':
        return '#f687b3';
      case 'high_relationship_risk':
        return '#fc8181';
      case 'critical_emotional_risk':
        return '#c53030';
      default:
        return '#667eea';
    }
  };

  const categoryColor = getCategoryColor(result.category);

  return (
    <div className="results-container">
      <div className="results-header" style={{ borderLeftColor: categoryColor }}>
        <h1 className="results-headline">{result.summaryHeadline}</h1>
        <p className="results-tagline">{result.recommendedPath.validationMessage}</p>
      </div>

      <section className="results-section summary-section">
        <h2>Your Assessment Summary</h2>
        <p className="summary-text">{result.summaryText}</p>
      </section>

      {result.isSafetyRisk && (
        <section className="results-section safety-alert">
          <h3>⚠️ Safety Matters</h3>
          {result.safetyRecommendation && <p className="safety-text">{result.safetyRecommendation}</p>}
          {result.scores.safetyFlags.safetyNotes.length > 0 && (
            <ul className="safety-notes">
              {result.scores.safetyFlags.safetyNotes.map((note, i) => (
                <li key={i}>{note}</li>
              ))}
            </ul>
          )}
        </section>
      )}

      <section className="results-section scores-section">
        <h2>Your Scores</h2>
        <div className="scores-grid">
          <div className="score-card">
            <h3>Emotional Load</h3>
            <div className="score-value">{Math.round(result.scores.emotionalLoad.score)}/100</div>
            <div className={`score-severity ${result.scores.emotionalLoad.severity}`}>
              {result.scores.emotionalLoad.severity.toUpperCase()}
            </div>
            <p className="score-description">
              Your overall emotional stress, mood, anxiety, and sleep quality
            </p>
          </div>

          <div className="score-card">
            <h3>Identity Erosion</h3>
            <div className="score-value">{Math.round(result.scores.identityErosion.score)}/100</div>
            <div className={`score-severity ${result.scores.identityErosion.severity}`}>
              {result.scores.identityErosion.severity.toUpperCase()}
            </div>
            <p className="score-description">Your sense of self, autonomy, and purpose</p>
          </div>

          <div className="score-card">
            <h3>Relationship Risk</h3>
            <div className="score-value">{Math.round(result.scores.relationshipRisk.score)}/100</div>
            <div className={`score-severity ${result.scores.relationshipRisk.severity}`}>
              {result.scores.relationshipRisk.severity.toUpperCase()}
            </div>
            <p className="score-description">
              Quality of communication, conflict, and intimacy in relationships
            </p>
          </div>

          <div className="score-card">
            <h3>Stress Control</h3>
            <div className="score-value">{Math.round(result.scores.stressControl.score)}/100</div>
            <div className={`score-severity ${result.scores.stressControl.severity}`}>
              {result.scores.stressControl.severity.toUpperCase()}
            </div>
            <p className="score-description">Your ability to manage stress and healthy coping</p>
          </div>
        </div>
      </section>

      {result.keyFindings.length > 0 && (
        <section className="results-section findings-section">
          <h2>Key Findings</h2>
          <ul className="findings-list">
            {result.keyFindings.map((finding, i) => (
              <li key={i}>{finding}</li>
            ))}
          </ul>
        </section>
      )}

      {result.timelineInsights && (
        <section className="results-section timeline-section">
          <h2>Timeline & Change</h2>
          <p className="timeline-text">{result.timelineInsights}</p>
          {result.changeIndicators.length > 0 && (
            <div className="change-indicators">
              {result.changeIndicators.map((indicator, i) => (
                <div key={i} className="change-indicator-badge">
                  {indicator}
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <section
        className="results-section recommended-path"
        style={{ borderTopColor: categoryColor, borderLeftColor: categoryColor }}
      >
        <h2>Recommended Next Steps</h2>

        <div className="priority-badge" style={{ backgroundColor: categoryColor }}>
          {result.recommendedPath.priority.toUpperCase()} PRIORITY
        </div>

        {result.recommendedPath.followUpPeriod && (
          <p className="follow-up">Timeline: {result.recommendedPath.followUpPeriod}</p>
        )}

        <div className="actions-list">
          <h3>Actions to Consider</h3>
          <ul>
            {result.recommendedPath.actions.map((action, i) => (
              <li key={i}>{action}</li>
            ))}
          </ul>
        </div>

        {result.recommendedPath.resources.length > 0 && (
          <div className="resources-list">
            <h3>Resources</h3>
            <div className="resources-grid">
              {result.recommendedPath.resources.map((resource, i) => (
                <div key={i} className="resource-card">
                  {resource.icon && <span className="resource-icon">{resource.icon}</span>}
                  <h4>{resource.title}</h4>
                  <p>{resource.description}</p>
                  {resource.link && (
                    <a href={resource.link} target="_blank" rel="noopener noreferrer">
                      Learn more →
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      <section className="results-section metadata-section">
        <p className="metadata">
          Assessment completed in{' '}
          {Math.floor(result.assessmentDurationSeconds / 60)}:
          {String(result.assessmentDurationSeconds % 60).padStart(2, '0')}
        </p>
        <p className="metadata">Session ID: {result.sessionId}</p>
        <p className="metadata-note">This assessment is confidential and stored on your device only.</p>
      </section>

      <div className="results-actions">
        {onPrintClick && (
          <button className="action-button secondary" onClick={onPrintClick}>
            🖨️ Print Results
          </button>
        )}
        {onExportClick && (
          <button className="action-button secondary" onClick={onExportClick}>
            📥 Export PDF
          </button>
        )}
        {onStartOver && (
          <button className="action-button secondary" onClick={onStartOver}>
            ↻ Take Assessment Again
          </button>
        )}
      </div>

      <style jsx>{`
        .results-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 0;
        }
        .results-header {
          padding: 2rem;
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          border-left: 6px solid #667eea;
          border-radius: 8px;
          margin-bottom: 2rem;
        }
        .results-headline {
          font-size: 2rem;
          font-weight: 700;
          margin: 0 0 1rem 0;
          color: #1a202c;
          line-height: 1.3;
        }
        .results-tagline {
          font-size: 1.05rem;
          color: #4a5568;
          margin: 0;
          line-height: 1.6;
        }
        .results-section {
          background: white;
          padding: 1.75rem;
          margin-bottom: 1.5rem;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
        }
        .results-section h2 {
          font-size: 1.4rem;
          font-weight: 700;
          margin: 0 0 1.25rem 0;
          color: #2d3748;
        }
        .results-section h3 {
          font-size: 1.1rem;
          font-weight: 600;
          margin: 1rem 0 0.75rem 0;
          color: #2d3748;
        }
        .summary-section p {
          font-size: 1.05rem;
          line-height: 1.7;
          color: #4a5568;
          margin: 0;
        }
        .safety-alert {
          border-left: 4px solid #c53030;
          background-color: #fff5f5;
        }
        .safety-text {
          font-size: 1rem;
          color: #742a2a;
          font-weight: 500;
          margin: 0.75rem 0 0 0;
          line-height: 1.6;
        }
        .safety-notes {
          list-style: none;
          padding: 1rem;
          background: white;
          border-radius: 6px;
          margin: 1rem 0 0 0;
        }
        .safety-notes li {
          color: #742a2a;
          margin: 0.5rem 0;
          padding-left: 1.5rem;
          position: relative;
        }
        .safety-notes li:before {
          content: '⚠️';
          position: absolute;
          left: 0;
        }
        .scores-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.25rem;
          margin-top: 1rem;
        }
        .score-card {
          padding: 1.25rem;
          background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
          border-radius: 8px;
          border: 1px solid #e2e8f0;
          text-align: center;
        }
        .score-card h3 {
          font-size: 0.95rem;
          font-weight: 600;
          margin: 0 0 0.75rem 0;
          color: #2d3748;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .score-value {
          font-size: 2.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin: 0.5rem 0;
        }
        .score-severity {
          display: inline-block;
          padding: 0.375rem 0.75rem;
          border-radius: 12px;
          font-size: 0.8rem;
          font-weight: 700;
          margin: 0.75rem 0;
          letter-spacing: 0.5px;
        }
        .score-severity.low {
          background-color: #c6f6d5;
          color: #22543d;
        }
        .score-severity.moderate {
          background-color: #bee3f8;
          color: #2c5282;
        }
        .score-severity.elevated {
          background-color: #feebc8;
          color: #7c2d12;
        }
        .score-severity.critical {
          background-color: #fed7d7;
          color: #742a2a;
        }
        .score-description {
          font-size: 0.85rem;
          color: #718096;
          margin: 0.75rem 0 0 0;
          line-height: 1.5;
        }
        .findings-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .findings-list li {
          padding: 0.75rem 0 0.75rem 1.5rem;
          position: relative;
          color: #4a5568;
          line-height: 1.6;
          border-bottom: 1px solid #e2e8f0;
        }
        .findings-list li:last-child {
          border-bottom: none;
        }
        .findings-list li:before {
          content: '→';
          position: absolute;
          left: 0;
          color: #667eea;
          font-weight: bold;
        }
        .timeline-text {
          font-size: 1rem;
          color: #4a5568;
          margin: 0 0 1rem 0;
          line-height: 1.6;
        }
        .change-indicators {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-top: 1rem;
        }
        .change-indicator-badge {
          padding: 0.5rem 1rem;
          background-color: #edf2f7;
          border-left: 3px solid #667eea;
          border-radius: 4px;
          font-size: 0.9rem;
          color: #2d3748;
          font-weight: 500;
        }
        .recommended-path {
          border-top: 4px solid;
          border-left: 4px solid;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
        }
        .priority-badge {
          display: inline-block;
          padding: 0.625rem 1.25rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-radius: 20px;
          font-size: 0.85rem;
          font-weight: 700;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }
        .follow-up {
          font-size: 0.95rem;
          color: #667eea;
          font-weight: 600;
          margin: 0 0 1rem 0;
        }
        .actions-list ul {
          list-style: none;
          padding: 0;
          margin: 0.75rem 0 1.5rem 0;
        }
        .actions-list li {
          padding: 0.75rem 0 0.75rem 1.75rem;
          position: relative;
          color: #4a5568;
          line-height: 1.6;
        }
        .actions-list li:before {
          content: '✓';
          position: absolute;
          left: 0;
          color: #48bb78;
          font-weight: bold;
          font-size: 1.1rem;
        }
        .resources-list {
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e2e8f0;
        }
        .resources-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.25rem;
          margin-top: 1rem;
        }
        .resource-card {
          padding: 1.25rem;
          background: white;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          transition: all 0.2s ease;
        }
        .resource-card:hover {
          border-color: #667eea;
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
        }
        .resource-icon {
          font-size: 1.75rem;
          display: block;
          margin-bottom: 0.75rem;
        }
        .resource-card h4 {
          font-size: 1rem;
          font-weight: 600;
          margin: 0 0 0.5rem 0;
          color: #2d3748;
        }
        .resource-card p {
          font-size: 0.9rem;
          color: #718096;
          margin: 0 0 0.75rem 0;
          line-height: 1.5;
        }
        .resource-card a {
          display: inline-block;
          font-size: 0.9rem;
          color: #667eea;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s ease;
        }
        .resource-card a:hover {
          color: #764ba2;
          text-decoration: underline;
        }
        .metadata-section {
          background-color: #f7fafc;
          border-left: 2px solid #cbd5e0;
        }
        .metadata {
          font-size: 0.85rem;
          color: #718096;
          margin: 0 0 0.5rem 0;
        }
        .metadata-note {
          font-size: 0.85rem;
          color: #a0aec0;
          font-style: italic;
          margin: 0.75rem 0 0 0;
        }
        .results-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
          margin-top: 2rem;
        }
        .action-button {
          padding: 0.875rem 1.5rem;
          font-size: 1rem;
          font-weight: 600;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .action-button.secondary {
          background: white;
          color: #667eea;
          border: 2px solid #667eea;
        }
        .action-button.secondary:hover {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border-color: transparent;
        }
        .action-button:active {
          transform: translateY(1px);
        }
        @media (max-width: 768px) {
          .results-header {
            padding: 1.5rem;
          }
          .results-headline {
            font-size: 1.5rem;
          }
          .results-tagline {
            font-size: 0.95rem;
          }
          .results-section {
            padding: 1.25rem;
          }
          .scores-grid {
            grid-template-columns: 1fr;
          }
          .resources-grid {
            grid-template-columns: 1fr;
          }
          .results-actions {
            flex-direction: column;
          }
          .action-button {
            width: 100%;
          }
        }
        @media print {
          .results-actions {
            display: none;
          }
          .results-container {
            max-width: 100%;
          }
          .results-section {
            page-break-inside: avoid;
          }
        }
      `}</style>
    </div>
  );
};

export default ResultsDisplay;
