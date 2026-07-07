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

  const strokeColor = isSelected ? '#1e3a8a' : isHovered ? '#1e40af' : '#1e3a8a';

  return (
    <path
      d={d}
      fill={fillColor}
      stroke={strokeColor}
      strokeWidth={isSelected ? 2 : isHovered ? 1.8 : 1.2}
      strokeLinecap="round"
      strokeLinejoin="round"
      filter="url(#shadow)"
      onClick={() => onClick(id)}
      onMouseEnter={() => onMouseEnter(id)}
      onMouseLeave={onMouseLeave}
      style={{ cursor: 'pointer', transition: 'fill 0.2s ease-out, stroke-width 0.15s ease-out' }}
    />
  );
});

ProvincePath.displayName = 'ProvincePath';

export default ProvincePath;
