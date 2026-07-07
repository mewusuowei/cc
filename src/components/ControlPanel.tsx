import { memo, useCallback } from 'react';
import { Plus, Minus, RotateCcw, MapPin } from 'lucide-react';
import { useMapStore } from '@/store/mapStore';

const ControlPanel = () => {
  const scale = useMapStore((state) => state.scale);
  const setScale = useMapStore((state) => state.setScale);
  const resetView = useMapStore((state) => state.resetView);

  const handleZoomIn = useCallback(() => {
    setScale(scale * 1.2);
  }, [scale, setScale]);

  const handleZoomOut = useCallback(() => {
    setScale(scale * 0.8);
  }, [scale, setScale]);

  const handleReset = useCallback(() => {
    resetView();
  }, [resetView]);

  const zoomPercent = Math.round(scale * 100);

  return (
    <div className="absolute top-4 right-4 flex flex-col gap-2">
      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-3 flex flex-col gap-2 border border-blue-100">
        <button
          onClick={handleZoomIn}
          className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-all duration-200 hover:scale-105 active:scale-95"
          title="放大"
        >
          <Plus className="w-5 h-5" />
        </button>
        <button
          onClick={handleZoomOut}
          className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-all duration-200 hover:scale-105 active:scale-95"
          title="缩小"
        >
          <Minus className="w-5 h-5" />
        </button>
        <div className="w-full h-px bg-blue-200" />
        <button
          onClick={handleReset}
          className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-all duration-200 hover:scale-105 active:scale-95"
          title="重置视图"
        >
          <RotateCcw className="w-5 h-5" />
        </button>
      </div>

      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-3 border border-blue-100">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <MapPin className="w-4 h-4 text-blue-500" />
          <span>缩放比例</span>
        </div>
        <div className="mt-2 text-lg font-semibold text-blue-600 text-center">
          {zoomPercent}%
        </div>
      </div>

      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-3 border border-blue-100">
        <div className="text-xs text-gray-500 space-y-1">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-blue-300" />
            <span>悬停高亮</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-blue-700" />
            <span>选中状态</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded bg-blue-100 border border-blue-400" />
            <span>默认状态</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ControlPanel);
