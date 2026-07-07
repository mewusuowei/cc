import { memo } from 'react';
import { provinces } from '@/data/provinces';

interface ProvincePathProps {
  id: string;
  d: string;
  isSelected: boolean;
  isHovered: boolean;
  onClick: (id: string) => void;
  onMouseEnter: (id: string) => void;
  onMouseLeave: () => void;
}

const ProvincePath = memo(({ id, d, isSelected, isHovered, onClick, onMouseEnter, onMouseLeave }: ProvincePathProps) => {
  const getColor = () => {
    if (isSelected) return '#1e40af';
    if (isHovered) return '#3b82f6';
    return '#93c5fd';
  };

  return (
    <path
      d={d}
      fill={getColor()}
      stroke="#1e40af"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      filter="url(#shadow)"
      onClick={() => onClick(id)}
      onMouseEnter={() => onMouseEnter(id)}
      onMouseLeave={onMouseLeave}
      style={{ cursor: 'pointer', transition: 'fill 0.15s ease-out' }}
    />
  );
});

ProvincePath.displayName = 'ProvincePath';

export default ProvincePath;
