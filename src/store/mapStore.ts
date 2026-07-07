import { create } from 'zustand';
import { shallow } from 'zustand/shallow';
import { Province } from '@/data/provinces';

export type DisplayMode = 'default' | 'area' | 'population';

interface MapState {
  scale: number;
  translateX: number;
  translateY: number;
  selectedProvince: Province | null;
  isDetailPanelOpen: boolean;
  hoveredProvinceId: string | null;
  displayMode: DisplayMode;
  setScale: (scale: number) => void;
  setTranslate: (x: number, y: number) => void;
  resetView: () => void;
  selectProvince: (province: Province | null) => void;
  setHoveredProvince: (id: string | null) => void;
  setDisplayMode: (mode: DisplayMode) => void;
}

export const useMapStore = create<MapState>((set) => ({
  scale: 1,
  translateX: 0,
  translateY: 0,
  selectedProvince: null,
  isDetailPanelOpen: false,
  hoveredProvinceId: null,
  displayMode: 'default',
  setScale: (scale) => set({ scale: Math.max(0.5, Math.min(5, scale)) }),
  setTranslate: (x, y) => set({ translateX: x, translateY: y }),
  resetView: () => set({ scale: 1, translateX: 0, translateY: 0 }),
  selectProvince: (province) =>
    set({ selectedProvince: province, isDetailPanelOpen: province !== null }),
  setHoveredProvince: (id) => set({ hoveredProvinceId: id }),
  setDisplayMode: (mode) => set({ displayMode: mode }),
}));

export { shallow };
