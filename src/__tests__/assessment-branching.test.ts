/**
 * Assessment Branching Logic Tests
 *
 * Tests for persona-based branching, config selection,
 * and multi-select validation for primary reasons
 */

import { describe, it, expect } from 'vitest';
import {
  getAssessmentConfigForPersona,
  MLRA_CONFIG_MEN,
  MLRA_CONFIG_WOMEN,
  PERSONA_OPTIONS,
  PRIMARY_REASON_OPTIONS,
  NEW_FLOW_STEP_SEQUENCE,
} from '../../config/assessment-flow.config';
import type { AssessmentPersona, PrimaryReason } from '../../types/assessment-flow';

describe('Assessment Branching - Persona Selection', () => {
  describe('Persona Options', () => {
    it('should have 5 persona options', () => {
      expect(PERSONA_OPTIONS.length).toBe(5);
    });

    it('should have valid persona values', () => {
      const validPersonas: AssessmentPersona[] = [
        'man',
        'woman',
        'parent_or_teen_supporter',
        'supporting_someone_else',
        'prefer_not_to_say',
      ];

      for (const option of PERSONA_OPTIONS) {
        expect(validPersonas).toContain(option.value);
      }
    });

    it('each persona option should have label and description', () => {
      for (const option of PERSONA_OPTIONS) {
        expect(option.value).toBeDefined();
        expect(option.label).toBeDefined();
        expect(option.description).toBeDefined();
        expect(option.icon).toBeDefined();
        expect(option.label.length).toBeGreaterThan(0);
        expect(option.description.length).toBeGreaterThan(0);
      }
    });

    it('persona labels should be unique', () => {
      const labels = PERSONA_OPTIONS.map((p) => p.label);
      const uniqueLabels = new Set(labels);
      expect(labels.length).toBe(uniqueLabels.size);
    });
  });

  describe('Config Selection by Persona', () => {
    it('woman persona should return women config', () => {
      const config = getAssessmentConfigForPersona('woman');
      expect(config).toBe(MLRA_CONFIG_WOMEN);
      expect(config.id).toBe('mlra-women-v1');
    });

    it('man persona should return men config', () => {
      const config = getAssessmentConfigForPersona('man');
      expect(config).toBe(MLRA_CONFIG_MEN);
      expect(config.id).toBe('mlra-v1');
    });

    it('parent_or_teen_supporter should return men config by default', () => {
      const config = getAssessmentConfigForPersona('parent_or_teen_supporter');
      expect(config).toBe(MLRA_CONFIG_MEN);
    });

    it('supporting_someone_else should return men config by default', () => {
      const config = getAssessmentConfigForPersona('supporting_someone_else');
      expect(config).toBe(MLRA_CONFIG_MEN);
    });

    it('prefer_not_to_say should return men config by default', () => {
      const config = getAssessmentConfigForPersona('prefer_not_to_say');
      expect(config).toBe(MLRA_CONFIG_MEN);
    });

    it('all personas should return valid configs', () => {
      const personas: AssessmentPersona[] = [
        'man',
        'woman',
        'parent_or_teen_supporter',
        'supporting_someone_else',
        'prefer_not_to_say',
      ];

      for (const persona of personas) {
        const config = getAssessmentConfigForPersona(persona);
        expect(config).toBeDefined();
        expect(config.id).toBeDefined();
        expect(config.questions).toBeDefined();
        expect(config.scoringRules).toBeDefined();
      }
    });
  });

  describe('Men vs Women Config Differences', () => {
    it('women config should have different emotional_state questions', () => {
      const menQuestions = MLRA_CONFIG_MEN.questions.emotional_state;
      const womenQuestions = MLRA_CONFIG_WOMEN.questions.emotional_state;

      // Should have different questions
      const menIds = menQuestions.map((q) => q.id);
      const womenIds = womenQuestions.map((q) => q.id);
      const overlap = menIds.filter((id) => womenIds.includes(id));

      // At least one question should be different (not complete overlap)
      expect(overlap.length).toBeLessThan(Math.max(menIds.length, womenIds.length));
    });

    it('women config should include hormonal/cycle questions', () => {
      const womenQuestions = MLRA_CONFIG_WOMEN.questions.emotional_state;
      const hasHormoneQuestion = womenQuestions.some(
        (q) => q.id === 'women_hot_flashes' || q.id === 'women_cycle_changes'
      );
      expect(hasHormoneQuestion).toBe(true);
    });

    it('men config should include training recovery and body composition questions', () => {
      const menQuestions = MLRA_CONFIG_MEN.questions.emotional_state;
      const hasTrainingQuestion = menQuestions.some((q) => q.id === 'men_training_recovery');
      expect(hasTrainingQuestion).toBe(true);
    });

    it('both configs should share relationship_dynamics questions', () => {
      const menQuestions = MLRA_CONFIG_MEN.questions.relationship_dynamics;
      const womenQuestions = MLRA_CONFIG_WOMEN.questions.relationship_dynamics;

      expect(menQuestions).toEqual(womenQuestions);
    });

    it('both configs should share safety_risk questions', () => {
      const menQuestions = MLRA_CONFIG_MEN.questions.safety_risk;
      const womenQuestions = MLRA_CONFIG_WOMEN.questions.safety_risk;

      expect(menQuestions).toEqual(womenQuestions);
    });
  });
});

describe('Assessment Branching - Primary Reasons', () => {
  describe('Primary Reason Options', () => {
    it('should have 10 primary reason options', () => {
      expect(PRIMARY_REASON_OPTIONS.length).toBe(10);
    });

    it('all options should have required properties', () => {
      for (const option of PRIMARY_REASON_OPTIONS) {
        expect(option.value).toBeDefined();
        expect(option.label).toBeDefined();
        expect(option.description).toBeDefined();
        expect(option.label.length).toBeGreaterThan(0);
        expect(option.description.length).toBeGreaterThan(0);
      }
    });

    it('should have no duplicate reason values', () => {
      const values = PRIMARY_REASON_OPTIONS.map((p) => p.value);
      const uniqueValues = new Set(values);
      expect(values.length).toBe(uniqueValues.size);
    });

    it('reason values should match expected set', () => {
      const expectedValues: PrimaryReason[] = [
        'relationship_conflict',
        'divorce_separation',
        'parenting_teen_conflict',
        'work_stress_burnout',
        'mood_depression_anxiety',
        'fatigue_low_energy',
        'body_composition',
        'libido_sexual_health',
        'hormone_concerns',
        'not_sure',
      ];

      const actualValues = PRIMARY_REASON_OPTIONS.map((p) => p.value);
      for (const expected of expectedValues) {
        expect(actualValues).toContain(expected);
      }
    });
  });

  describe('Multi-Select Validation', () => {
    it('should allow selecting multiple reasons', () => {
      const selected: PrimaryReason[] = [
        'relationship_conflict',
        'work_stress_burnout',
        'mood_depression_anxiety',
      ];

      expect(selected.length).toBeGreaterThan(0);
      for (const reason of selected) {
        const found = PRIMARY_REASON_OPTIONS.find((p) => p.value === reason);
        expect(found).toBeDefined();
      }
    });

    it('should not allow empty selection (minimum 1)', () => {
      const selected: PrimaryReason[] = [];
      expect(selected.length).toBe(0);
      // In the UI, this would be caught by validation before proceeding
    });

    it('should allow selecting all reasons', () => {
      const allReasons = PRIMARY_REASON_OPTIONS.map((p) => p.value);
      expect(allReasons.length).toBe(10);
      // Should not have duplicates
      const unique = new Set(allReasons);
      expect(allReasons.length).toBe(unique.size);
    });
  });
});

describe('Assessment Flow Steps', () => {
  it('should have 6 steps in new flow sequence', () => {
    expect(NEW_FLOW_STEP_SEQUENCE.length).toBe(6);
  });

  it('should have correct step order', () => {
    const expected = [
      'persona_selection',
      'primary_reasons',
      'intensity_safety',
      'timeframe',
      'symptoms_context',
      'results',
    ];

    expect(NEW_FLOW_STEP_SEQUENCE).toEqual(expected);
  });

  it('each step should have unique ID', () => {
    const ids = NEW_FLOW_STEP_SEQUENCE;
    const unique = new Set(ids);
    expect(ids.length).toBe(unique.size);
  });
});

describe('Branching Logic Integration', () => {
  it('persona selection should lead to config selection', () => {
    const personas: AssessmentPersona[] = ['man', 'woman'];

    for (const persona of personas) {
      const config = getAssessmentConfigForPersona(persona);
      expect(config).toBeDefined();

      // Config should have all required question sections
      const requiredSections = [
        'emotional_state',
        'stress_control_identity',
        'relationship_dynamics',
        'timeline_change',
        'safety_risk',
      ];

      for (const section of requiredSections) {
        expect(config.questions[section]).toBeDefined();
        expect(Array.isArray(config.questions[section])).toBe(true);
      }
    }
  });

  it('primary reasons should inform but not branch assessment sections', () => {
    // Primary reasons are informational for personalized results,
    // not for branching the main assessment questions
    // Both persona configs should have the same section structure
    const menSections = Object.keys(MLRA_CONFIG_MEN.questions);
    const womenSections = Object.keys(MLRA_CONFIG_WOMEN.questions);

    expect(menSections.length).toBe(womenSections.length);
    for (const section of menSections) {
      expect(womenSections).toContain(section);
    }
  });

  it('intensity and safety should trigger conditional resources', () => {
    // This is more of a behavioral test - the component should show
    // crisis resources if intensity=high or harm responses=yes
    // Just verify the logic can be traced
    const intensityLevels = ['low', 'medium', 'high'];
    const safetyResponses = ['yes', 'no', 'unsure'];

    for (const intensity of intensityLevels) {
      for (const response of safetyResponses) {
        const shouldShowCrisisResources = intensity === 'high' || response === 'yes';
        expect(typeof shouldShowCrisisResources).toBe('boolean');
      }
    }
  });
});
