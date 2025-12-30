/**
 * MLRA Integration Examples
 *
 * This file demonstrates how to integrate the MLRA assessment
 * into different application contexts.
 */

// ============================================================================
// EXAMPLE 1: Next.js App Router Page
// ============================================================================

// app/assessment/page.tsx
import { MLRAPage } from '@/components/assessment/MLRAPage';

export const metadata = {
  title: 'Men\'s Life & Relationship Assessment',
  description: 'Take a free, anonymous assessment of your wellbeing, identity, and relationships.',
};

export default function AssessmentPage() {
  return (
    <main>
      <MLRAPage
        onResultsGenerated={(result) => {
          // Optional: Send to analytics, backend, etc.
          console.log('Assessment completed:', result);
        }}
      />
    </main>
  );
}

// ============================================================================
// EXAMPLE 2: React Query Integration (with optional backend)
// ============================================================================

import { useMutation } from '@tanstack/react-query';
import type { AssessmentResult } from '@/types/assessment';

async function saveAssessmentResult(result: AssessmentResult) {
  const response = await fetch('/api/assessments', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(result),
  });
  return response.json();
}

export function AssessmentPageWithBackend() {
  const mutation = useMutation({
    mutationFn: saveAssessmentResult,
    onSuccess: (data) => {
      console.log('Result saved:', data);
      // Redirect to results page, show success message, etc.
    },
  });

  return (
    <MLRAPage
      onResultsGenerated={async (result) => {
        // Optionally save to backend
        mutation.mutate(result);
      }}
    />
  );
}

// ============================================================================
// EXAMPLE 3: Custom Results Handling
// ============================================================================

import { useState } from 'react';
import type { AssessmentResult, ResultCategory } from '@/types/assessment';

export function AssessmentWithCustomHandling() {
  const [result, setResult] = useState<AssessmentResult | null>(null);

  const handleResults = (result: AssessmentResult) => {
    setResult(result);

    // Route based on result category
    switch (result.category) {
      case 'critical_emotional_risk':
        // Show crisis resources prominently
        console.log('Critical - show crisis resources');
        break;
      case 'high_relationship_risk':
        // Suggest couples therapy resources
        console.log('Relationship risk - suggest couples therapy');
        break;
      case 'identity_erosion':
        // Suggest identity/therapy work
        console.log('Identity erosion - suggest therapy');
        break;
      case 'stable_strained':
        // Suggest self-care
        console.log('Stable but strained - suggest self-care');
        break;
    }

    // Send to CRM or analytics
    if (window.gtag) {
      window.gtag('event', 'assessment_completed', {
        category: result.category,
        emotional_load: Math.round(result.scores.emotionalLoad.score),
        identity_erosion: Math.round(result.scores.identityErosion.score),
        relationship_risk: Math.round(result.scores.relationshipRisk.score),
      });
    }
  };

  return <MLRAPage onResultsGenerated={handleResults} />;
}

// ============================================================================
// EXAMPLE 4: Admin/Aggregated Results Dashboard
// ============================================================================

import { useMemo } from 'react';

interface AggregatedResults {
  totalAssessments: number;
  averageScores: Record<string, number>;
  categoryDistribution: Record<ResultCategory, number>;
  highestRiskAreas: string[];
}

/**
 * Process multiple assessment results for analytics
 */
export function analyzeResults(results: AssessmentResult[]): AggregatedResults {
  const categories: Record<ResultCategory, number> = {
    stable_strained: 0,
    identity_erosion: 0,
    high_relationship_risk: 0,
    critical_emotional_risk: 0,
  };

  let sumEmotional = 0;
  let sumIdentity = 0;
  let sumRelationship = 0;

  results.forEach((result) => {
    categories[result.category]++;
    sumEmotional += result.scores.emotionalLoad.score;
    sumIdentity += result.scores.identityErosion.score;
    sumRelationship += result.scores.relationshipRisk.score;
  });

  const count = Math.max(1, results.length);

  return {
    totalAssessments: results.length,
    averageScores: {
      emotionalLoad: Math.round(sumEmotional / count),
      identityErosion: Math.round(sumIdentity / count),
      relationshipRisk: Math.round(sumRelationship / count),
    },
    categoryDistribution: categories,
    highestRiskAreas:
      sumRelationship / count > 50
        ? ['Relationship Issues', 'Communication Breakdown']
        : sumIdentity / count > 50
          ? ['Identity Loss', 'Autonomy Issues']
          : ['Emotional Stress', 'Coping Challenges'],
  };
}

// ============================================================================
// EXAMPLE 5: Conditional Assessment Routing
// ============================================================================

/**
 * Show different assessment versions based on user context
 */
export function ConditionalAssessment() {
  const [userContext, setUserContext] = useState<'new' | 'returning'>('new');

  // For returning users, could skip sections they've already completed
  // For new users, show full assessment

  return <MLRAPage />;
}

// ============================================================================
// EXAMPLE 6: Assessment Result Export
// ============================================================================

import jsPDF from 'jspdf';

/**
 * Export assessment result to PDF
 */
export function exportResultToPDF(result: AssessmentResult) {
  const doc = new jsPDF();

  // Title
  doc.setFontSize(24);
  doc.text('Assessment Results', 20, 20);

  // Category
  doc.setFontSize(16);
  doc.text(`Category: ${result.summaryHeadline}`, 20, 40);

  // Summary
  doc.setFontSize(12);
  const summaryLines = doc.splitTextToSize(result.summaryText, 170);
  doc.text(summaryLines, 20, 60);

  // Scores
  let yPosition = 100 + summaryLines.length * 5;
  doc.setFontSize(14);
  doc.text('Your Scores:', 20, yPosition);

  yPosition += 10;
  doc.setFontSize(11);
  doc.text(`Emotional Load: ${Math.round(result.scores.emotionalLoad.score)}/100`, 20, yPosition);
  yPosition += 7;
  doc.text(`Identity Erosion: ${Math.round(result.scores.identityErosion.score)}/100`, 20, yPosition);
  yPosition += 7;
  doc.text(`Relationship Risk: ${Math.round(result.scores.relationshipRisk.score)}/100`, 20, yPosition);
  yPosition += 7;
  doc.text(`Stress Control: ${Math.round(result.scores.stressControl.score)}/100`, 20, yPosition);

  // Recommended actions
  yPosition += 15;
  doc.setFontSize(14);
  doc.text('Recommended Next Steps:', 20, yPosition);

  yPosition += 10;
  doc.setFontSize(11);
  result.recommendedPath.actions.forEach((action) => {
    const actionLines = doc.splitTextToSize(`• ${action}`, 170);
    doc.text(actionLines, 20, yPosition);
    yPosition += actionLines.length * 5 + 3;
  });

  // Footer
  doc.setFontSize(9);
  doc.text(`Generated: ${new Date(result.generatedAt).toLocaleString()}`, 20, doc.internal.pageSize.height - 10);
  doc.text(`Session: ${result.sessionId}`, 20, doc.internal.pageSize.height - 5);

  // Download
  doc.save(`assessment-results-${result.sessionId}.pdf`);
}

/**
 * Export assessment result as CSV (for bulk data)
 */
export function exportResultToCSV(result: AssessmentResult): string {
  const rows = [
    ['Session ID', result.sessionId],
    ['Generated At', new Date(result.generatedAt).toISOString()],
    ['Category', result.category],
    ['Duration (seconds)', result.assessmentDurationSeconds],
    ['', ''],
    ['Score', 'Value', 'Severity'],
    ['Emotional Load', result.scores.emotionalLoad.score, result.scores.emotionalLoad.severity],
    ['Identity Erosion', result.scores.identityErosion.score, result.scores.identityErosion.severity],
    ['Relationship Risk', result.scores.relationshipRisk.score, result.scores.relationshipRisk.severity],
    ['Stress Control', result.scores.stressControl.score, result.scores.stressControl.severity],
  ];

  return rows.map((row) => row.map((cell) => `"${cell}"`).join(',')).join('\n');
}

// ============================================================================
// EXAMPLE 7: Assessment Progress Persistence
// ============================================================================

import { saveAssessmentProgress, restoreAssessmentProgress } from '@/hooks/useAssessment';

/**
 * Enable users to save and resume assessments
 */
export function PersistentAssessmentPage() {
  const [sessionId] = useState(() => {
    // Check for existing session in localStorage
    const saved = localStorage.getItem('mlra_current_session');
    return saved || generateSessionId();
  });

  useEffect(() => {
    localStorage.setItem('mlra_current_session', sessionId);
  }, [sessionId]);

  const handleResultsGenerated = (result: AssessmentResult) => {
    // Clear saved session after completion
    localStorage.removeItem('mlra_current_session');
    clearAssessmentProgress(sessionId);
  };

  return <MLRAPage onResultsGenerated={handleResultsGenerated} />;
}

// ============================================================================
// EXAMPLE 8: A/B Testing Assessment Variants
// ============================================================================

/**
 * Run A/B test on assessment language or questions
 */
export function ABTestedAssessment() {
  const [variant] = useState(() => {
    // Randomly assign variant (50/50)
    return Math.random() < 0.5 ? 'control' : 'treatment';
  });

  const handleResults = (result: AssessmentResult) => {
    // Track variant in analytics
    if (window.gtag) {
      window.gtag('event', 'assessment_completed', {
        variant,
        category: result.category,
      });
    }
  };

  // In a real app, you'd pass different config based on variant
  return <MLRAPage onResultsGenerated={handleResults} />;
}

// ============================================================================
// EXAMPLE 9: Accessibility Testing
// ============================================================================

/**
 * Helper to validate WCAG compliance
 */
export function validateAccessibility() {
  // In production, use tools like axe-core
  const axe = require('axe-core');

  axe.run(document, (results) => {
    if (results.violations.length > 0) {
      console.error('Accessibility violations found:', results.violations);
    } else {
      console.log('Assessment passes accessibility checks');
    }
  });
}

// ============================================================================
// EXAMPLE 10: Error Handling & Retry Logic
// ============================================================================

/**
 * Wrapped assessment with error boundary
 */
export function AssessmentWithErrorHandling() {
  const [error, setError] = useState<string | null>(null);

  const handleError = (err: Error) => {
    console.error('Assessment error:', err);
    setError(
      'An error occurred. Your progress has been saved. Please refresh and try again.'
    );
  };

  if (error) {
    return (
      <div style={{ padding: '2rem', background: '#fff5f5', color: '#742a2a' }}>
        <h2>Something went wrong</h2>
        <p>{error}</p>
        <button
          onClick={() => {
            setError(null);
            window.location.reload();
          }}
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div onError={(e) => handleError(e as any)}>
      <MLRAPage />
    </div>
  );
}

export default MLRAPage;
