import type { CSSProperties } from 'react';

interface IconProps {
  d: string;
  size?: number;
  stroke?: string;
  strokeWidth?: number;
  fill?: string;
  cap?: 'round' | 'butt' | 'square';
  join?: 'round' | 'miter' | 'bevel';
  className?: string;
  style?: CSSProperties;
}

/** 24×24 stroked-path icon (the prototype's SVG convention). */
export function Icon({
  d,
  size = 24,
  stroke = 'currentColor',
  strokeWidth = 1.7,
  fill = 'none',
  cap,
  join,
  className,
  style,
}: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={cap}
      strokeLinejoin={join}
      className={className}
      style={style}
    >
      <path d={d} />
    </svg>
  );
}
