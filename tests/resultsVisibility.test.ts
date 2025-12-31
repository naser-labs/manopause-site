import { describe, it, expect } from 'vitest';
import { hasSteps, hasResources } from '../src/lib/resultsVisibility';

describe('results visibility helpers', () => {
  it('handles undefined payload', () => {
    expect(hasSteps()).toBe(false);
    expect(hasResources()).toBe(false);
  });

  it('returns false when properties are missing or not arrays', () => {
    expect(hasSteps({})).toBe(false);
    expect(hasResources({})).toBe(false);
    // @ts-expect-error intentional bad type
    expect(hasSteps({ nextSteps: { foo: 'bar' } })).toBe(false);
    // @ts-expect-error intentional bad type
    expect(hasResources({ resources: 'link' as any })).toBe(false);
  });

  it('returns false for empty arrays', () => {
    expect(hasSteps({ nextSteps: [] })).toBe(false);
    expect(hasResources({ resources: [] })).toBe(false);
  });

  it('returns true when arrays have items', () => {
    expect(
      hasSteps({ nextSteps: [{ title: 'Do a thing', body: 'Details', timeHorizon: 'today' }] })
    ).toBe(true);
    expect(
      hasResources({ resources: [{ label: 'Help', url: '/get-help' }] })
    ).toBe(true);
  });
});
