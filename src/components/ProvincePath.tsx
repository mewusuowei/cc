import { memo, useMemo } from 'react';
import { getProvinceColorByMode } from '@/lib/colorUtils';
import { DisplayMode } from '@/store/mapStore';

interface ProvincePathProps {
  id: string;
  d: string;
  isSelected: boolean;
  isHovered: boolean;
  displayMode: DisplayMode;
  onClick: (id: string) => void;
  onMouseEnter: (id: string) => void;
  onMouseLeave: () => void;
}

const ProvincePath = memo(({
  id,
  d,
  isSelected,
  isHovered,
  displayMode,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: ProvincePathProps) => {
  const fillColor = useMemo(() => {
    return getProvinceColorByMode(id, displayMode, isSelected, isHovered);
  }, [id, displayMode, isSelected, isHovered]);

  return (
    <g>
      <path
        d={d}
        fill={fillColor}
        stroke="#ffffff"
        strokeWidth={isSelected ? 3 : isHovered ? 2.5 : 2}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ transition: 'fill 0.2s ease-out, stroke-width 0.15s ease-out' }}
      />
      <path
        d={d}
        fill="none"
        stroke="#1e3a8a"
        strokeWidth={isSelected ? 2 : isHovered ? 1.5 : 1}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transition: 'stroke-width 0.15s ease-out, opacity 0.2s ease-out',
          opacity: isHovered || isSelected ? 1 : 0.7,
        }}
      />
      <path
        d={d}
        fill="transparent"
        stroke="transparent"
        strokeWidth="8"
        onClick={() => onClick(id)}
        onMouseEnter={() => onMouseEnter(id)}
        onMouseLeave={onMouseLeave}
        style={{ cursor: 'pointer' }}
      />
    </g>
  );
});

ProvincePath.displayName = 'ProvincePath';

export default ProvincePath;
