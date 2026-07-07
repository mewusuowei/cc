import { maxArea, maxPopulation, minArea, minPopulation, provinces } from '@/data/provinces';
import { DisplayMode } from '@/store/mapStore';

const AREA_COLORS = [
  '#dbeafe',
  '#bfdbfe',
  '#93c5fd',
  '#60a5fa',
  '#3b82f6',
  '#2563eb',
  '#1d4ed8',
  '#1e40af',
  '#1e3a8a',
  '#172554',
];

const POPULATION_COLORS = [
  '#dcfce7',
  '#bbf7d0',
  '#86efac',
  '#4ade80',
  '#22c55e',
  '#16a34a',
  '#15803d',
  '#166534',
  '#14532d',
  '#052e16',
];

const getColorIndex = (value: number, min: number, max: number, steps: number): number => {
  if (max === min) return 0;
  const ratio = (value - min) / (max - min);
  return Math.min(steps - 1, Math.max(0, Math.floor(ratio * steps)));
};

export const getProvinceColorByMode = (
  provinceId: string,
  mode: DisplayMode,
  isSelected: boolean,
  isHovered: boolean
): string => {
  const province = provinces[provinceId];
  if (!province) return '#93c5fd';

  if (isSelected) {
    return '#1e40af';
  }

  if (isHovered) {
    if (mode === 'default') return '#3b82f6';
    if (mode === 'area') return '#1d4ed8';
    if (mode === 'population') return '#15803d';
  }

  if (mode === 'default') {
    return '#93c5fd';
  }

  if (mode === 'area') {
    const idx = getColorIndex(
      Math.log(province.areaValue),
      Math.log(minArea),
      Math.log(maxArea),
      AREA_COLORS.length
    );
    return AREA_COLORS[idx];
  }

  if (mode === 'population') {
    const idx = getColorIndex(
      Math.log(province.populationValue),
      Math.log(minPopulation),
      Math.log(maxPopulation),
      POPULATION_COLORS.length
    );
    return POPULATION_COLORS[idx];
  }

  return '#93c5fd';
};

export const getLegendColors = (mode: DisplayMode): { color: string; label: string }[] => {
  if (mode === 'area') {
    return [
      { color: AREA_COLORS[9], label: '最大' },
      { color: AREA_COLORS[7], label: '' },
      { color: AREA_COLORS[5], label: '' },
      { color: AREA_COLORS[3], label: '' },
      { color: AREA_COLORS[1], label: '最小' },
    ];
  }
  if (mode === 'population') {
    return [
      { color: POPULATION_COLORS[9], label: '最多' },
      { color: POPULATION_COLORS[7], label: '' },
      { color: POPULATION_COLORS[5], label: '' },
      { color: POPULATION_COLORS[3], label: '' },
      { color: POPULATION_COLORS[1], label: '最少' },
    ];
  }
  return [];
};
