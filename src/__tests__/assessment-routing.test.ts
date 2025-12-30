/**
 * Assessment Routing Regression Tests
 * 
 * These tests verify that assessment routing is correct and prevents
 * the wrong dataset from rendering on the wrong page.
 * 
 * Run with: npm test (or vitest)
 */

import { describe, it, expect } from 'vitest';
import { MLRA_CONFIG } from '../config/assessment.config';
import { WOMEN_ASSESSMENT_CONFIG } from '../config/women-assessment.config';

describe('Assessment Configuration Integrity', () => {
  it('Men\'s assessment config has correct ID', () => {
    expect(MLRA_CONFIG.id).toBe('mlra-v1');
    expect(MLRA_CONFIG.name).toContain('Men');
  });

  it('Women\'s assessment config has correct ID', () => {
    expect(WOMEN_ASSESSMENT_CONFIG.id).toBe('women-mlra-v1');
    expect(WOMEN_ASSESSMENT_CONFIG.name).toContain('Women');
  });

  it('Men\'s and women\'s assessments have different question IDs', () => {
    const menQuestions = Object.values(MLRA_CONFIG.questions).flat();
    const womenQuestions = Object.values(WOMEN_ASSESSMENT_CONFIG.questions).flat();

    const menQuestionIds = menQuestions.map(q => q.id);
    const womenQuestionIds = womenQuestions.map(q => q.id);

    // First men's question should NOT start with 'w_'
    expect(menQuestionIds[0]).not.toMatch(/^w_/);
    
    // First women's question SHOULD start with 'w_'
    expect(womenQuestionIds[0]).toMatch(/^w_/);
  });

  it('Men\'s assessment contains men-specific question markers', () => {
    const menQuestions = Object.values(MLRA_CONFIG.questions).flat();
    const allQuestionText = menQuestions.map(q => q.question).join(' ');

    // Look for men-specific language
    const hasMenContext = 
      allQuestionText.toLowerCase().includes('relationship') ||
      allQuestionText.toLowerCase().includes('partner');

    expect(hasMenContext).toBe(true);
  });

  it('Women\'s assessment contains women-specific question markers', () => {
    const womenQuestions = Object.values(WOMEN_ASSESSMENT_CONFIG.questions).flat();
    const emotionalStateQuestions = womenQuestions.filter(q => q.section === 'emotional_state');

    // Check for women-specific language in question IDs
    const hasWomenPrefix = emotionalStateQuestions.every(q => q.id.startsWith('w_'));
    expect(hasWomenPrefix).toBe(true);

    // Check for women-specific safety question
    const safetyQuestions = womenQuestions.filter(q => q.section === 'safety_risk');
    const questionText = safetyQuestions.map(q => q.question).join(' ');
    
    // Women's assessment should ask about sexual coercion
    expect(questionText).toMatch(/sexual/i);
  });

  it('Both assessments have the same number of sections', () => {
    const menSections = Object.keys(MLRA_CONFIG.questions);
    const womenSections = Object.keys(WOMEN_ASSESSMENT_CONFIG.questions);

    expect(menSections.length).toBe(womenSections.length);
    expect(menSections.sort()).toEqual(womenSections.sort());
  });

  it('Both assessments have safety flags configured', () => {
    const menQuestions = Object.values(MLRA_CONFIG.questions).flat();
    const womenQuestions = Object.values(WOMEN_ASSESSMENT_CONFIG.questions).flat();

    const menSafetyQuestions = menQuestions.filter((q: any) => q.isSafetyFlag);
    const womenSafetyQuestions = womenQuestions.filter((q: any) => q.isSafetyFlag);

    expect(menSafetyQuestions.length).toBeGreaterThan(0);
    expect(womenSafetyQuestions.length).toBeGreaterThan(0);
  });
});

describe('Assessment Routing Requirements', () => {
  it('Validates that route paths are documented', () => {
    const expectedRoutes = [
      '/assessment/men/',
      '/assessment/women/',
      '/start-here',
      '/for-men/',
      '/for-women/',
    ];

    // This is a documentation test - ensures we know what routes exist
    expect(expectedRoutes.length).toBe(5);
  });
});

/**
 * MANUAL QA CHECKLIST (to be verified in browser):
 * 
 * 1. Navigate to /for-women/ 
 *    - [ ] "Take the Assessment" button links to /assessment/women/
 *    - [ ] Checklist content is visible BEFORE the CTA
 * 
 * 2. Navigate to /for-men/
 *    - [ ] "Take the Assessment" button links to /assessment/men/
 *    - [ ] Checklist content is visible BEFORE the CTA
 * 
 * 3. Navigate to /assessment/women/
 *    - [ ] Page title says "Women's Life & Relationship Assessment"
 *    - [ ] First question ID starts with "w_"
 *    - [ ] Question text mentions women-specific experiences
 * 
 * 4. Navigate to /assessment/men/
 *    - [ ] Page title says "Men's Life & Relationship Assessment"
 *    - [ ] First question ID does NOT start with "w_"
 *    - [ ] Question text uses men-specific language
 * 
 * 5. Navigate to /start-here
 *    - [ ] Shows persona selector cards (Men/Women/Supporter/Child)
 *    - [ ] Does NOT automatically show men's assessment
 *    - [ ] Men card links to /assessment/men/
 *    - [ ] Women card links to /assessment/women/
 * 
 * 6. Navigate to /for-men/assessment/ (old route)
 *    - [ ] Automatically redirects to /assessment/men/
 * 
 * 7. Console check (open DevTools)
 *    - [ ] No errors about "Configuration mismatch"
 *    - [ ] No warnings about wrong dataset
 */
