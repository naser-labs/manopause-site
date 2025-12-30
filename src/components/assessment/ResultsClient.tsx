/**
 * Results Client Component
 *
 * Client-only wrapper that loads assessment results from browser storage
 * and renders the ResultsDisplay component. This prevents SSR/build-time
 * errors when assessment data doesn't exist.
 */

import React, { useState, useEffect } from 'react';
import ResultsDisplay from './ResultsDisplay';
import type { AssessmentResult } from '../../types/assessment';

const ResultsClient: React.FC = () => {
  const [result, setResult] = useState<AssessmentResult | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load assessment result from browser storage
    try {
      const storedResult = sessionStorage.getItem('assessmentResult');
      if (storedResult) {
        const parsedResult = JSON.parse(storedResult) as AssessmentResult;
        setResult(parsedResult);
      }
    } catch (error) {
      console.error('Failed to load assessment result:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handlePrint = () => {
    window.print();
  };

  const handleExport = () => {
    // Placeholder for PDF export functionality
    console.log('Export to PDF functionality coming soon');
  };

  const handleStartOver = () => {
    // Clear stored results and redirect to assessment
    sessionStorage.removeItem('assessmentResult');
    window.location.href = '/for-men/assessment/';
  };

  if (isLoading) {
    return (
      <div style={{ 
        padding: '4rem 2rem', 
        textAlign: 'center',
        background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
        borderRadius: '12px'
      }}>
        <p style={{ fontSize: '1.1rem', color: '#718096' }}>Loading your results...</p>
      </div>
    );
  }

  return (
    <ResultsDisplay
      result={result}
      onPrintClick={handlePrint}
      onExportClick={handleExport}
      onStartOver={handleStartOver}
    />
  );
};

export default ResultsClient;
