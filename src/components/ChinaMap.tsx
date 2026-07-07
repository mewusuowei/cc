import { useState, useRef, useEffect, useCallback, useMemo } from 'react';
import { useMapStore } from '@/store/mapStore';
import { provinces } from '@/data/provinces';
import { provincePaths } from '@/data/provincePaths';
import { getProvinceColorByMode } from '@/lib/colorUtils';

const SVG_WIDTH = 850;
const SVG_HEIGHT = 550;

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

  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const translateStartRef = useRef({ x: 0, y: 0 });
  const rafIdRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number; scale: number; distance: number } | null>(null);

  const selectedId = selectedProvince?.id || null;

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
    (id: string) => {
      const province = provinces[id];
      if (province) {
        selectProvince(province);
      }
    },
    [selectProvince]
  );

  const handleProvinceMouseEnter = useCallback(
    (id: string) => {
      setHoveredProvince(id);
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

  const smallProvinces = ['beijing', 'tianjin', 'shanghai', 'hongkong', 'macau', 'ningxia'];

  return (
    <div
      className="w-full h-full cursor-grab active:cursor-grabbing overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100 touch-none select-none"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <svg
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        className="w-full h-full"
        style={svgStyle}
      >
        {provincePaths.map((province) => {
          const isSelected = selectedId === province.id;
          const isHovered = hoveredProvinceId === province.id;
          const fillColor = getProvinceColorByMode(province.id, displayMode, isSelected, isHovered);
          const strokeWidth = isSelected ? 2 : isHovered ? 1.5 : 1;

          return (
            <g key={province.id}>
              <path
                d={province.d}
                fill={fillColor}
                stroke="#ffffff"
                strokeWidth={strokeWidth}
                strokeLinecap="round"
                strokeLinejoin="round"
                style={{
                  cursor: 'pointer',
                  transition: 'fill 0.2s ease-out, stroke-width 0.15s ease-out',
                }}
                onClick={() => handleProvinceClick(province.id)}
                onMouseEnter={() => handleProvinceMouseEnter(province.id)}
                onMouseLeave={handleProvinceMouseLeave}
              />
              {!smallProvinces.includes(province.id) && (
                <text
                  x={province.labelX}
                  y={province.labelY}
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
                  {provinces[province.id]?.abbreviation}
                </text>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export default ChinaMap;
