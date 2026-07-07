import { memo, useCallback } from 'react';
import { X, Building2, Users, Maximize, Flag } from 'lucide-react';
import { useMapStore } from '@/store/mapStore';

const ProvinceDetail = () => {
  const selectedProvince = useMapStore((state) => state.selectedProvince);
  const isDetailPanelOpen = useMapStore((state) => state.isDetailPanelOpen);
  const selectProvince = useMapStore((state) => state.selectProvince);

  const handleClose = useCallback(() => {
    selectProvince(null);
  }, [selectProvince]);

  if (!isDetailPanelOpen || !selectedProvince) return null;

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <div
        className="absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-300"
        onClick={handleClose}
      />

      <div className="relative w-full max-w-md bg-white shadow-2xl transform transition-transform duration-300 ease-out">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl font-bold">
                {selectedProvince.abbreviation}
              </div>
              <div>
                <h2 className="text-xl font-bold">{selectedProvince.name}</h2>
                <p className="text-blue-100 text-sm">点击其他省份查看详情</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/20 hover:bg-white/30 transition-colors duration-200"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 p-6 space-y-6 overflow-y-auto">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-100">
              <div className="flex items-center gap-3 mb-3">
                <Flag className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-gray-600">省份简称</span>
              </div>
              <div className="text-3xl font-bold text-blue-600">
                {selectedProvince.abbreviation}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Building2 className="w-4 h-4 text-gray-500" />
                  <span className="text-xs font-medium text-gray-500">省会城市</span>
                </div>
                <div className="text-lg font-semibold text-gray-800">
                  {selectedProvince.capital}
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Users className="w-4 h-4 text-gray-500" />
                  <span className="text-xs font-medium text-gray-500">人口数量</span>
                </div>
                <div className="text-lg font-semibold text-gray-800">
                  {selectedProvince.population}
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                <div className="flex items-center gap-2 mb-2">
                  <Maximize className="w-4 h-4 text-gray-500" />
                  <span className="text-xs font-medium text-gray-500">面积大小</span>
                </div>
                <div className="text-lg font-semibold text-gray-800">
                  {selectedProvince.area}
                </div>
              </div>
            </div>

            <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
              <h3 className="text-sm font-medium text-blue-700 mb-2">数据说明</h3>
              <p className="text-xs text-blue-600 leading-relaxed">
                以上数据为参考值，人口数据来源于第七次全国人口普查结果，面积数据为行政区划总面积。实际数据可能会有所变动。
              </p>
            </div>
          </div>

          <div className="p-4 border-t border-gray-100 bg-white">
            <button
              onClick={handleClose}
              className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors duration-200"
            >
              关闭详情
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default memo(ProvinceDetail);
