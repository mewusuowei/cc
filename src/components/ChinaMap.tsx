import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useMapStore } from '@/store/mapStore';
import { provinces } from '@/data/provinces';
import { getProvinceColorByMode } from '@/lib/colorUtils';
import * as d3geo from 'd3-geo';

interface GeoFeature {
  type: 'Feature';
  properties: {
    name: string;
    adcode: number;
    center?: [number, number];
    centroid?: [number, number];
  };
  geometry: any;
}

const provinceIdMap: Record<string, string> = {
  '110000': 'beijing',
  '120000': 'tianjin',
  '130000': 'hebei',
  '140000': 'shanxi',
  '150000': 'neimenggu',
  '210000': 'liaoning',
  '220000': 'jilin',
  '230000': 'heilongjiang',
  '310000': 'shanghai',
  '320000': 'jiangsu',
  '330000': 'zhejiang',
  '340000': 'anhui',
  '350000': 'fujian',
  '360000': 'jiangxi',
  '370000': 'shandong',
  '410000': 'henan',
  '420000': 'hubei',
  '430000': 'hunan',
  '440000': 'guangdong',
  '450000': 'guangxi',
  '460000': 'hainan',
  '500000': 'chongqing',
  '510000': 'sichuan',
  '520000': 'guizhou',
  '530000': 'yunnan',
  '540000': 'xizang',
  '610000': 'shaanxi',
  '620000': 'gansu',
  '630000': 'qinghai',
  '640000': 'ningxia',
  '650000': 'xinjiang',
  '710000': 'taiwan',
  '810000': 'hongkong',
  '820000': 'macau',
};

const SVG_WIDTH = 900;
const SVG_HEIGHT = 700;

const ChinaMap = () => {
  const scale = useMapStore((state) => state.scale);
  const translateX = useMapStore((state) => state.translateX);
  const translateY = useMapStore((state) => state.translateY);
  const selectedProvince = useMapStore((state) => state.selectedProvince);
  const hoveredProvinceId = useMapStore((state) => state.hoveredProvinceId);
  const displayMode = useMapStore((state) => state.displayMode);
  const setScale = useMapStore((state) => state.setScale);
  const setTranslate = useMapStore((state) => state.setTranslate);
  const resetView = useMapStore((state) => state.resetView);
  const selectProvince = useMapStore((state) => state.selectProvince);
  const setHoveredProvince = useMapStore((state) => state.setHoveredProvince);

  const [geoData, setGeoData] = useState<GeoFeature[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const translateStartRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const touchStartRef = useRef<{ x: number; y: number; scale: number; distance: number } | null>(null);

  const selectedId = selectedProvince?.id || null;

  useEffect(() => {
    fetch('/data/china-provinces.json')
      .then((res) => res.json())
      .then((data) => {
        setGeoData(data.features);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to load geo data:', err);
        setIsLoading(false);
      });
  }, []);

  const projection = useMemo(() => {
    if (geoData.length === 0) return null;
    const geoJson = { type: 'FeatureCollection' as const, features: geoData };
    const proj = d3geo.geoMercator().fitSize([SVG_WIDTH, SVG_HEIGHT - 50], geoJson as any);
    return proj;
  }, [geoData]);

  const pathGenerator = useMemo(() => {
    if (!projection) return null;
    return d3geo.geoPath(projection);
  }, [projection]);

  const provinceCentroids = useMemo(() => {
    if (!projection || !pathGenerator) return {};
    const centroids: Record<string, { x: number; y: number }> = {};
    geoData.forEach((feature) => {
      const adcode = String(feature.properties.adcode);
      const pid = provinceIdMap[adcode];
      if (pid) {
        try {
          const centroid = pathGenerator.centroid(feature);
          if (centroid && !isNaN(centroid[0]) && !isNaN(centroid[1])) {
            centroids[pid] = { x: centroid[0], y: centroid[1] };
          }
        } catch (e) {
          // ignore
        }
      }
    });
    return centroids;
  }, [geoData, projection, pathGenerator]);

  const getDistance = (touch1: React.Touch, touch2: React.Touch) => {
    const dx = touch1.clientX - touch2.clientX;
    const dy = touch1.clientY - touch2.clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = requestAnimationFrame(() => {
        const delta = e.deltaY > 0 ? 0.92 : 1.08;
        setScale(scale * delta);
        rafIdRef.current = null;
      });
    },
    [scale, setScale]
  );

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      if (e.button === 0) {
        setIsDragging(true);
        dragStartRef.current = { x: e.clientX, y: e.clientY };
        translateStartRef.current = { x: translateX, y: translateY };
      }
    },
    [translateX, translateY]
  );

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
      rafIdRef.current = requestAnimationFrame(() => {
        const dx = e.clientX - dragStartRef.current.x;
        const dy = e.clientY - dragStartRef.current.y;
        setTranslate(translateStartRef.current.x + dx, translateStartRef.current.y + dy);
        rafIdRef.current = null;
      });
    },
    [isDragging, setTranslate]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
    setHoveredProvince(null);
  }, [setHoveredProvince]);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      if (e.touches.length === 1) {
        setIsDragging(true);
        dragStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        translateStartRef.current = { x: translateX, y: translateY };
        touchStartRef.current = null;
      } else if (e.touches.length === 2) {
        setIsDragging(false);
        const distance = getDistance(e.touches[0], e.touches[1]);
        touchStartRef.current = {
          x: (e.touches[0].clientX + e.touches[1].clientX) / 2,
          y: (e.touches[0].clientY + e.touches[1].clientY) / 2,
          scale: scale,
          distance,
        };
      }
    },
    [translateX, translateY, scale]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 1 && isDragging) {
        if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = requestAnimationFrame(() => {
          const dx = e.touches[0].clientX - dragStartRef.current.x;
          const dy = e.touches[0].clientY - dragStartRef.current.y;
          setTranslate(translateStartRef.current.x + dx, translateStartRef.current.y + dy);
          rafIdRef.current = null;
        });
      } else if (e.touches.length === 2 && touchStartRef.current) {
        if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = requestAnimationFrame(() => {
          const newDistance = getDistance(e.touches[0], e.touches[1]);
          const scaleRatio = newDistance / touchStartRef.current!.distance;
          setScale(touchStartRef.current!.scale * scaleRatio);
          rafIdRef.current = null;
        });
      }
    },
    [isDragging, setTranslate, setScale]
  );

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
    touchStartRef.current = null;
  }, []);

  useEffect(() => {
    const moveHandler = (e: MouseEvent) => handleMouseMove(e);
    const upHandler = () => handleMouseUp();
    window.addEventListener('mousemove', moveHandler);
    window.addEventListener('mouseup', upHandler);
    return () => {
      window.removeEventListener('mousemove', moveHandler);
      window.removeEventListener('mouseup', upHandler);
      if (rafIdRef.current) cancelAnimationFrame(rafIdRef.current);
    };
  }, [handleMouseMove, handleMouseUp]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      switch (e.key) {
        case '+':
        case '=':
          e.preventDefault();
          setScale(scale * 1.2);
          break;
        case '-':
        case '_':
          e.preventDefault();
          setScale(scale * 0.8);
          break;
        case '0':
          e.preventDefault();
          resetView();
          break;
        case 'Escape':
          selectProvince(null);
          break;
        case 'ArrowUp':
          e.preventDefault();
          setTranslate(translateX, translateY + 50);
          break;
        case 'ArrowDown':
          e.preventDefault();
          setTranslate(translateX, translateY - 50);
          break;
        case 'ArrowLeft':
          e.preventDefault();
          setTranslate(translateX + 50, translateY);
          break;
        case 'ArrowRight':
          e.preventDefault();
          setTranslate(translateX - 50, translateY);
          break;
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [scale, translateX, translateY, setScale, setTranslate, resetView, selectProvince]);

  const handleProvinceClick = useCallback(
    (adcode: string) => {
      const pid = provinceIdMap[adcode];
      if (pid) {
        const province = provinces[pid];
        if (province) {
          selectProvince(province);
        }
      }
    },
    [selectProvince]
  );

  const handleProvinceMouseEnter = useCallback(
    (adcode: string) => {
      const pid = provinceIdMap[adcode];
      if (pid) {
        setHoveredProvince(pid);
      }
    },
    [setHoveredProvince]
  );

  const handleProvinceMouseLeave = useCallback(() => {
    setHoveredProvince(null);
  }, [setHoveredProvince]);

  const svgStyle = useMemo(
    () => ({
      transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
      transformOrigin: 'center center' as const,
      willChange: 'transform',
    }),
    [translateX, translateY, scale]
  );

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-blue-500 animate-pulse">加载地图数据中...</div>
      </div>
    );
  }

  const smallProvinces = ['beijing', 'tianjin', 'shanghai', 'hongkong', 'macau', 'ningxia'];

  return (
    <div
      ref={containerRef}
      className="w-full h-full cursor-grab active:cursor-grabbing overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 touch-none select-none"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <svg
        ref={svgRef}
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        className="w-full h-full"
        style={svgStyle}
      >
        {pathGenerator &&
          geoData.map((feature) => {
            const adcode = String(feature.properties.adcode);
            const pid = provinceIdMap[adcode];
            if (!pid) return null;
            const pathD = pathGenerator(feature);
            if (!pathD) return null;
            const isSelected = selectedId === pid;
            const isHovered = hoveredProvinceId === pid;
            const fillColor = getProvinceColorByMode(pid, displayMode, isSelected, isHovered);
            const strokeWidth = isSelected ? 1.5 : isHovered ? 1.2 : 0.8;

            return (
              <g key={adcode}>
                <path
                  d={pathD}
                  fill={fillColor}
                  stroke="#ffffff"
                  strokeWidth={strokeWidth}
                  strokeLinejoin="round"
                  style={{
                    cursor: 'pointer',
                    transition: 'fill 0.2s ease-out, stroke-width 0.15s ease-out',
                  }}
                  onClick={() => handleProvinceClick(adcode)}
                  onMouseEnter={() => handleProvinceMouseEnter(adcode)}
                  onMouseLeave={handleProvinceMouseLeave}
                />
              </g>
            );
          })}

        {Object.entries(provinceCentroids).map(([pid, pos]) => {
          if (smallProvinces.includes(pid)) return null;
          const province = provinces[pid];
          if (!province) return null;
          const isHovered = hoveredProvinceId === pid;
          const isSelected = selectedId === pid;
          return (
            <text
              key={`label-${pid}`}
              x={pos.x}
              y={pos.y}
              textAnchor="middle"
              dominantBaseline="middle"
              fontSize={isSelected ? 10 : isHovered ? 9 : 8}
              fontWeight={isSelected || isHovered ? 600 : 400}
              fill={isSelected ? '#ffffff' : isHovered ? '#1e40af' : '#475569'}
              style={{
                pointerEvents: 'none',
                textShadow: isSelected ? '0 1px 2px rgba(0,0,0,0.5)' : 'none',
                transition: 'all 0.15s ease-out',
                fontFamily: 'system-ui, -apple-system, sans-serif',
              }}
            >
              {province.abbreviation}
            </text>
          );
        })}
      </svg>
    </div>
  );
};

export default ChinaMap;
