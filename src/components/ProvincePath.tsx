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

  const strokeWidth = isSelected ? 1.5 : isHovered ? 1.2 : 1;
  const strokeColor = '#ffffff';

  return (
    <g>
      <path
        d={d}
        fill={fillColor}
        stroke={strokeColor}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          transition: 'fill 0.2s ease-out, stroke-width 0.15s ease-out',
        }}
      />
      <path
        d={d}
        fill="none"
        stroke="rgba(0,0,0,0.15)"
        strokeWidth="0.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{ pointerEvents: 'none' }}
      />
      <path
        d={d}
        fill="transparent"
        stroke="transparent"
        strokeWidth="6"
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
