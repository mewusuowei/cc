import { useState, useRef, useEffect, useCallback } from 'react';
import { useMapStore } from '@/store/mapStore';
import { provinces } from '@/data/provinces';

const ChinaMap = () => {
  const { scale, translateX, translateY, selectedProvince, hoveredProvinceId, setScale, setTranslate, selectProvince, setHoveredProvince } = useMapStore();
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [translateStart, setTranslateStart] = useState({ x: 0, y: 0 });
  const svgRef = useRef<SVGSVGElement>(null);

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setScale(scale * delta);
  }, [scale, setScale]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (e.button === 0) {
      setIsDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
      setTranslateStart({ x: translateX, y: translateY });
    }
  }, [translateX, translateY]);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setTranslate(translateStart.x + dx, translateStart.y + dy);
  }, [isDragging, dragStart, translateStart, setTranslate]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setIsDragging(false);
    setHoveredProvince(null);
  }, [setHoveredProvince]);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);

  const getProvinceColor = (id: string) => {
    if (selectedProvince?.id === id) {
      return '#1e40af';
    }
    if (hoveredProvinceId === id) {
      return '#3b82f6';
    }
    return '#93c5fd';
  };

  const handleProvinceClick = (id: string) => {
    const province = provinces[id];
    if (province) {
      selectProvince(province);
    }
  };

  const handleProvinceMouseEnter = (id: string) => {
    setHoveredProvince(id);
  };

  const handleProvinceMouseLeave = () => {
    setHoveredProvince(null);
  };

  return (
    <div
      className="w-full h-full cursor-grab active:cursor-grabbing overflow-hidden bg-gradient-to-br from-blue-50 to-indigo-100"
      onWheel={handleWheel}
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
    >
      <svg
        ref={svgRef}
        viewBox="0 0 900 550"
        className="w-full h-full transition-transform duration-75"
        style={{
          transform: `translate(${translateX}px, ${translateY}px) scale(${scale})`,
          transformOrigin: 'center',
        }}
      >
        <defs>
          <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15" />
          </filter>
        </defs>

        <path
          d="M850,400 Q880,380 870,350 Q860,320 850,330 Q840,340 850,360 Q860,380 850,400 Z"
          fill={getProvinceColor('hongkong')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('hongkong')}
          onMouseEnter={() => handleProvinceMouseEnter('hongkong')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M860,410 Q875,400 870,390 Q865,380 860,385 Q855,390 860,400 Q865,410 860,410 Z"
          fill={getProvinceColor('macau')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('macau')}
          onMouseEnter={() => handleProvinceMouseEnter('macau')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M820,200 Q860,180 870,220 Q880,260 850,280 Q820,300 810,260 Q800,220 820,200 Z"
          fill={getProvinceColor('taiwan')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('taiwan')}
          onMouseEnter={() => handleProvinceMouseEnter('taiwan')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M60,50 L220,60 L240,100 L200,140 L160,120 L120,140 L80,100 L60,50 Z"
          fill={getProvinceColor('xinjiang')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('xinjiang')}
          onMouseEnter={() => handleProvinceMouseEnter('xinjiang')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M230,50 L320,70 L330,130 L280,170 L230,150 L220,100 L230,50 Z"
          fill={getProvinceColor('xizang')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('xizang')}
          onMouseEnter={() => handleProvinceMouseEnter('xizang')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M220,100 L300,110 L310,160 L260,180 L220,160 L210,120 L220,100 Z"
          fill={getProvinceColor('qinghai')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('qinghai')}
          onMouseEnter={() => handleProvinceMouseEnter('qinghai')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M220,160 L300,170 L320,230 L270,250 L230,230 L210,180 L220,160 Z"
          fill={getProvinceColor('gansu')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('gansu')}
          onMouseEnter={() => handleProvinceMouseEnter('gansu')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M310,130 L380,140 L390,190 L340,210 L300,190 L290,150 L310,130 Z"
          fill={getProvinceColor('sichuan')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('sichuan')}
          onMouseEnter={() => handleProvinceMouseEnter('sichuan')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M380,160 L440,170 L450,220 L400,240 L370,220 L360,180 L380,160 Z"
          fill={getProvinceColor('yunnan')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('yunnan')}
          onMouseEnter={() => handleProvinceMouseEnter('yunnan')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M380,200 L440,210 L450,260 L400,280 L370,260 L360,220 L380,200 Z"
          fill={getProvinceColor('guizhou')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('guizhou')}
          onMouseEnter={() => handleProvinceMouseEnter('guizhou')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M260,180 L330,190 L340,240 L290,260 L250,240 L240,200 L260,180 Z"
          fill={getProvinceColor('shaanxi')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('shaanxi')}
          onMouseEnter={() => handleProvinceMouseEnter('shaanxi')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M250,200 L320,210 L330,260 L280,280 L240,260 L230,220 L250,200 Z"
          fill={getProvinceColor('chongqing')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('chongqing')}
          onMouseEnter={() => handleProvinceMouseEnter('chongqing')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M140,80 L200,90 L210,140 L160,160 L120,140 L110,100 L140,80 Z"
          fill={getProvinceColor('neimenggu')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('neimenggu')}
          onMouseEnter={() => handleProvinceMouseEnter('neimenggu')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M140,160 L200,170 L210,220 L160,240 L120,220 L110,180 L140,160 Z"
          fill={getProvinceColor('shanxi')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('shanxi')}
          onMouseEnter={() => handleProvinceMouseEnter('shanxi')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M200,180 L260,190 L270,240 L220,260 L180,240 L170,200 L200,180 Z"
          fill={getProvinceColor('henan')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('henan')}
          onMouseEnter={() => handleProvinceMouseEnter('henan')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M260,210 L330,220 L340,270 L290,290 L250,270 L240,230 L260,210 Z"
          fill={getProvinceColor('hubei')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('hubei')}
          onMouseEnter={() => handleProvinceMouseEnter('hubei')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M320,240 L390,250 L400,300 L350,320 L310,300 L300,260 L320,240 Z"
          fill={getProvinceColor('hunan')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('hunan')}
          onMouseEnter={() => handleProvinceMouseEnter('hunan')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M380,280 L450,290 L460,340 L410,360 L370,340 L360,300 L380,280 Z"
          fill={getProvinceColor('guangdong')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('guangdong')}
          onMouseEnter={() => handleProvinceMouseEnter('guangdong')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M400,300 L470,310 L480,360 L430,380 L390,360 L380,320 L400,300 Z"
          fill={getProvinceColor('guangxi')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('guangxi')}
          onMouseEnter={() => handleProvinceMouseEnter('guangxi')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M480,350 L510,340 L520,370 L500,390 L470,380 L465,355 L480,350 Z"
          fill={getProvinceColor('hainan')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('hainan')}
          onMouseEnter={() => handleProvinceMouseEnter('hainan')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M220,240 L280,250 L290,300 L240,320 L200,300 L190,260 L220,240 Z"
          fill={getProvinceColor('anhui')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('anhui')}
          onMouseEnter={() => handleProvinceMouseEnter('anhui')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M280,230 L340,240 L350,290 L300,310 L260,290 L250,250 L280,230 Z"
          fill={getProvinceColor('jiangxi')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('jiangxi')}
          onMouseEnter={() => handleProvinceMouseEnter('jiangxi')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M340,260 L400,270 L410,320 L360,340 L320,320 L310,280 L340,260 Z"
          fill={getProvinceColor('fujian')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('fujian')}
          onMouseEnter={() => handleProvinceMouseEnter('fujian')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M160,200 L220,210 L230,260 L180,280 L140,260 L130,220 L160,200 Z"
          fill={getProvinceColor('hebei')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('hebei')}
          onMouseEnter={() => handleProvinceMouseEnter('hebei')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M165,210 L195,205 L200,230 L175,245 L155,235 L155,215 Z"
          fill={getProvinceColor('beijing')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('beijing')}
          onMouseEnter={() => handleProvinceMouseEnter('beijing')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M205,225 L225,220 L235,240 L215,255 L195,245 L195,230 Z"
          fill={getProvinceColor('tianjin')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('tianjin')}
          onMouseEnter={() => handleProvinceMouseEnter('tianjin')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M220,280 L280,290 L290,340 L240,360 L200,340 L190,300 L220,280 Z"
          fill={getProvinceColor('shandong')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('shandong')}
          onMouseEnter={() => handleProvinceMouseEnter('shandong')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M160,280 L220,290 L230,340 L180,360 L140,340 L130,300 L160,280 Z"
          fill={getProvinceColor('jiangsu')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('jiangsu')}
          onMouseEnter={() => handleProvinceMouseEnter('jiangsu')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M180,300 L240,310 L250,360 L200,380 L160,360 L150,320 L180,300 Z"
          fill={getProvinceColor('zhejiang')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('zhejiang')}
          onMouseEnter={() => handleProvinceMouseEnter('zhejiang')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M160,100 L220,110 L230,160 L180,180 L140,160 L130,120 L160,100 Z"
          fill={getProvinceColor('liaoning')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('liaoning')}
          onMouseEnter={() => handleProvinceMouseEnter('liaoning')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M160,160 L220,170 L230,220 L180,240 L140,220 L130,180 L160,160 Z"
          fill={getProvinceColor('jilin')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('jilin')}
          onMouseEnter={() => handleProvinceMouseEnter('jilin')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M160,220 L220,230 L230,280 L180,300 L140,280 L130,240 L160,220 Z"
          fill={getProvinceColor('heilongjiang')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('heilongjiang')}
          onMouseEnter={() => handleProvinceMouseEnter('heilongjiang')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M200,310 L230,305 L235,330 L215,345 L195,335 L195,315 Z"
          fill={getProvinceColor('shanghai')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('shanghai')}
          onMouseEnter={() => handleProvinceMouseEnter('shanghai')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />

        <path
          d="M260,250 L280,245 L285,265 L265,280 L250,270 L250,255 Z"
          fill={getProvinceColor('ningxia')}
          stroke="#1e40af"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#shadow)"
          onClick={() => handleProvinceClick('ningxia')}
          onMouseEnter={() => handleProvinceMouseEnter('ningxia')}
          onMouseLeave={handleProvinceMouseLeave}
          className="transition-all duration-200"
          style={{ cursor: 'pointer' }}
        />
      </svg>
    </div>
  );
};

export default ChinaMap;