import { describe, expect, it } from 'vitest';

import { DEMO_AREAS, DEMO_DIMENSIONS, makeSyntheticResponses, summarizeSynthetic } from './syntheticScenario.js';

describe('public synthetic scenario', () => {
  it('is deterministic, contains no worker identifiers and supports real filters', () => {
    const responses = makeSyntheticResponses('MEDIUM');
    expect(responses).toHaveLength(220);
    expect(makeSyntheticResponses('MEDIUM')).toEqual(responses);
    expect(Object.keys(responses[0])).toEqual(['area', 'sex', 'scores']);
    expect(responses.every((row) => DEMO_AREAS.includes(row.area) && row.scores.length === DEMO_DIMENSIONS.length)).toBe(true);

    const overall = summarizeSynthetic(responses);
    const operations = summarizeSynthetic(responses, { area: 'Operaciones' });
    const women = summarizeSynthetic(responses, { sex: 'Mujeres' });
    expect(overall.count).toBe(220);
    expect(operations.count).toBe(55);
    expect(women.count).toBe(112);
    expect(overall.dimensions.every((dimension) =>
      dimension.favorable + dimension.intermediate + dimension.unfavorable === overall.count)).toBe(true);
  });
});
