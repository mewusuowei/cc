import ChinaMap from '@/components/ChinaMap';
import ControlPanel from '@/components/ControlPanel';
import ProvinceDetail from '@/components/ProvinceDetail';

export default function Home() {
  return (
    <div className="w-full h-screen relative overflow-hidden">
      <header className="absolute top-0 left-0 right-0 z-20 bg-white/80 backdrop-blur-md border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
              <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M1 6h22M12 1V23M5 6l7-5 7 5M4 6v14a2 2 0 002 2h12a2 2 0 002-2V6" />
              </svg>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">中国地图</h1>
              <p className="text-xs text-gray-500">交互式行政区划 · 面积人口可视化</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="hidden md:inline">🖱️ 拖拽移动</span>
            <span className="hidden md:inline">🔍 滚轮缩放</span>
            <span className="hidden sm:inline">🎨 切换模式</span>
            <span>👆 点击详情</span>
          </div>
        </div>
      </header>

      <main className="w-full h-full pt-14">
        <ChinaMap />
      </main>

      <ControlPanel />
      <ProvinceDetail />
    </div>
  );
}