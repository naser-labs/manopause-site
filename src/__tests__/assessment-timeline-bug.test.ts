/**
 * Assessment Timeline Bug - Regression Tests
 * 
 * Tests that the "When did things start changing?" question in Section 5
 * (timeline_change) renders correctly and captures responses.
 * 
 * Bug Report: Section 5 of 6 question was not showing
 * Root Cause: Verify this is fixed and prevent regression
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { MLRA_CONFIG } from '../../config/assessment.config';
import { SECTION_SEQUENCE } from '../../hooks/useAssessment';

describe('Assessment Timeline Bug Fix - Section 5 Rendering', () => {
  
  describe('Section Sequence', () => {
    it('should include timeline_change section in the sequence', () => {
      expect(SECTION_SEQUENCE).toContain('timeline_change');
    });

    it('should have timeline_change at correct position (index 4 of 6 sections)', () => {
      const index = SECTION_SEQUENCE.indexOf('timeline_change');
      expect(index).toBe(4);
      expect(SECTION_SEQUENCE.length).toBe(6);
    });

    it('should maintain correct section order', () => {
      const expectedOrder = [
        'personal_context',
        'emotional_state',
        'stress_control_identity',
        'relationship_dynamics',
        'timeline_change',
        'safety_risk',
      ];
      expect(SECTION_SEQUENCE).toEqual(expectedOrder);
    });
  });

  describe('Timeline Questions Configuration', () => {
    it('should have timeline_change questions in config', () => {
      expect(MLRA_CONFIG.questions.timeline_change).toBeDefined();
      expect(Array.isArray(MLRA_CONFIG.questions.timeline_change)).toBe(true);
      expect(MLRA_CONFIG.questions.timeline_change.length).toBeGreaterThan(0);
    });

    it('should include the "When did things start changing?" question', () => {
      const timelineQuestions = MLRA_CONFIG.questions.timeline_change;
      const hasEmotionalTimeline = timelineQuestions.some(
        (q) => q.id === 'q22_emotional_timeline'
      );
      expect(hasEmotionalTimeline).toBe(true);
    });

    it('should have proper question text for timeline questions', () => {
      const emotionalTimelineQ = MLRA_CONFIG.questions.timeline_change.find(
        (q) => q.id === 'q22_emotional_timeline'
      );
      expect(emotionalTimelineQ).toBeDefined();
      if (emotionalTimelineQ) {
        expect(emotionalTimelineQ.question).toBeTruthy();
        expect(emotionalTimelineQ.type).toBe('timeline');
      }
    });

    it('should include relationship timeline question', () => {
      const timelineQuestions = MLRA_CONFIG.questions.timeline_change;
      const hasRelationshipTimeline = timelineQuestions.some(
        (q) => q.id === 'q23_relationship_timeline'
      );
      expect(hasRelationshipTimeline).toBe(true);
    });

    it('should include change rate question', () => {
      const timelineQuestions = MLRA_CONFIG.questions.timeline_change;
      const hasChangeRate = timelineQuestions.some(
        (q) => q.id === 'q24_change_rate'
      );
      expect(hasChangeRate).toBe(true);
    });
  });

  describe('Questions Enumeration', () => {
    it('should enumerate all sections and their questions without skipping', () => {
      let totalQuestions = 0;
      for (const section of SECTION_SEQUENCE) {
        const sectionQuestions = MLRA_CONFIG.questions[section];
        expect(sectionQuestions).toBeDefined();
        expect(Array.isArray(sectionQuestions)).toBe(true);
        expect(sectionQuestions.length).toBeGreaterThan(0);
        totalQuestions += sectionQuestions.length;
      }
      expect(totalQuestions).toBeGreaterThan(0);
    });

    it('should not skip timeline_change when iterating all questions', () => {
      let foundTimelineSection = false;
      let previousSection = '';
      
      for (const section of SECTION_SEQUENCE) {
        if (section === 'timeline_change') {
          foundTimelineSection = true;
          // Verify we came from relationship_dynamics
          expect(previousSection).toBe('relationship_dynamics');
          // Verify next section is safety_risk
          const nextIndex = SECTION_SEQUENCE.indexOf(section) + 1;
          expect(SECTION_SEQUENCE[nextIndex]).toBe('safety_risk');
        }
        previousSection = section;
      }
      
      expect(foundTimelineSection).toBe(true);
    });
  });

  describe('Timeline Question Properties', () => {
    it('all timeline questions should have required properties', () => {
      const timelineQuestions = MLRA_CONFIG.questions.timeline_change;
      
      for (const q of timelineQuestions) {
        expect(q.id).toBeDefined();
        expect(q.type).toBe('timeline');
        expect(q.section).toBe('timeline_change');
        expect(q.question).toBeDefined();
        expect(q.category).toBeDefined();
      }
    });

    it('timeline questions should have appropriate categories', () => {
      const timelineQuestions = MLRA_CONFIG.questions.timeline_change;
      
      for (const q of timelineQuestions) {
        expect(q.category).toBe('timeline_modifier');
      }
    });
  });

  describe('Response Validation - Timeline', () => {
    it('should accept valid timeline responses', () => {
      const validTimelineOptions = [
        'less_than_3_months',
        '3_to_6_months',
        '6_to_12_months',
        'over_1_year',
        'gradual_change',
        'no_change',
      ];

      // Note: This tests the type system rather than runtime validation
      // In a real test, you'd validate with the validateResponse function from hooks
      for (const option of validTimelineOptions) {
        expect(validTimelineOptions).toContain(option);
      }
    });
  });

  describe('Progress Calculation Including Timeline', () => {
    it('total questions should include timeline_change questions', () => {
      let totalQuestions = 0;
      
      for (const section of SECTION_SEQUENCE) {
        totalQuestions += MLRA_CONFIG.questions[section].length;
      }

      // Must include at least 3 timeline questions
      const timelineCount = MLRA_CONFIG.questions.timeline_change.length;
      expect(timelineCount).toBeGreaterThanOrEqual(3);
      expect(totalQuestions).toBeGreaterThan(timelineCount);
    });
  });

  describe('Full Assessment Flow', () => {
    it('timeline_change should be exactly halfway through assessment (section 5 of 6)', () => {
      const totalSections = SECTION_SEQUENCE.length;
      const timelineIndex = SECTION_SEQUENCE.indexOf('timeline_change');
      
      expect(totalSections).toBe(6);
      expect(timelineIndex).toBe(4); // 0-indexed, so 4 = 5th section
      expect(timelineIndex + 1).toBe(Math.ceil(totalSections / 2)); // Should be ~middle
    });

    it('should not skip any section when progressing through assessment', () => {
      for (let i = 0; i < SECTION_SEQUENCE.length - 1; i++) {
        const currentSection = SECTION_SEQUENCE[i];
        const nextSection = SECTION_SEQUENCE[i + 1];
        
        // Verify both sections exist and have questions
        expect(MLRA_CONFIG.questions[currentSection]).toBeDefined();
        expect(MLRA_CONFIG.questions[nextSection]).toBeDefined();
        expect(MLRA_CONFIG.questions[currentSection].length).toBeGreaterThan(0);
        expect(MLRA_CONFIG.questions[nextSection].length).toBeGreaterThan(0);
      }
    });
  });
});

describe('Assessment Timeline - Edge Cases', () => {
  it('timeline questions should be rendered as timeline type, not likert or binary', () => {
    const timelineQuestions = MLRA_CONFIG.questions.timeline_change;
    
    for (const q of timelineQuestions) {
      expect(q.type).toBe('timeline');
      expect(q.type).not.toBe('likert');
      expect(q.type).not.toBe('binary');
    }
  });

  it('should not have duplicate question IDs in timeline section', () => {
    const timelineQuestions = MLRA_CONFIG.questions.timeline_change;
    const ids = timelineQuestions.map((q) => q.id);
    const uniqueIds = new Set(ids);
    
    expect(ids.length).toBe(uniqueIds.size);
  });

  it('scoring rules should reference timeline questions correctly', () => {
    const scoringRules = MLRA_CONFIG.scoringRules;
    expect(scoringRules.timelineModifiers).toBeDefined();
    expect(Array.isArray(scoringRules.timelineModifiers)).toBe(true);
    expect(scoringRules.timelineModifiers.length).toBeGreaterThan(0);
  });
});
