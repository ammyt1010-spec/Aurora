/** Public, deterministic fixture. Never loaded from customer studies. */
export const SYNTHETIC_INVITED = 250;
export const SYNTHETIC_COMPLETED = 220;
export const DEMO_AREAS = ['Operaciones', 'Mantenimiento', 'Planta', 'Administración'];
export const DEMO_DIMENSIONS = [
  'Exigencias psicológicas en el trabajo',
  'Conflicto trabajo-familia',
  'Control sobre el trabajo',
  'Apoyo social y calidad de liderazgo',
  'Compensaciones del trabajo',
  'Capital social',
];

const BASE_INDEX = [61, 51, 46, 54, 48, 42];
const AREA_OFFSET = [10, 5, 0, -8];

export function makeSyntheticResponses(version = 'MEDIUM') {
  let seed = version === 'SHORT' ? 20261131 : 20261130;
  const random = () => {
    seed = (1664525 * seed + 1013904223) >>> 0;
    return seed / 2 ** 32;
  };

  return Array.from({ length: SYNTHETIC_COMPLETED }, (_, index) => {
    const areaIndex = index % DEMO_AREAS.length;
    const sex = Math.floor(index / DEMO_AREAS.length) % 2 === 0 ? 'Mujeres' : 'Hombres';
    const scores = BASE_INDEX.map((base, dimensionIndex) => Math.max(4, Math.min(96,
      Math.round(base + AREA_OFFSET[areaIndex] + (version === 'SHORT' ? -3 : 0)
        + (sex === 'Mujeres' && dimensionIndex === 1 ? 3 : 0) + (random() - .5) * 42),
    )));
    return { area: DEMO_AREAS[areaIndex], sex, scores };
  });
}

export function summarizeSynthetic(responses, { area = 'Todas', sex = 'Todos' } = {}) {
  const selected = responses.filter((row) =>
    (area === 'Todas' || row.area === area) && (sex === 'Todos' || row.sex === sex));
  const denominator = selected.length || 1;
  const dimensions = DEMO_DIMENSIONS.map((name, index) => {
    const favorable = selected.filter((row) => row.scores[index] < 45).length;
    const intermediate = selected.filter((row) => row.scores[index] >= 45 && row.scores[index] < 70).length;
    const unfavorable = selected.length - favorable - intermediate;
    return {
      name, favorable, intermediate, unfavorable,
      favorablePct: Math.round(favorable / denominator * 100),
      intermediatePct: Math.round(intermediate / denominator * 100),
      unfavorablePct: Math.round(unfavorable / denominator * 100),
    };
  });
  const priorityCount = dimensions.filter((dimension) => dimension.unfavorablePct >= 25).length;
  const focus = [...dimensions].sort((a, b) => b.unfavorablePct - a.unfavorablePct)[0];
  return { count: selected.length, dimensions, priorityCount, focus };
}
