import type { CSSProperties } from 'react';

export interface JoopmanLoaderProps {
  /** Width and height in pixels (or CSS length string). Defaults to 64px. */
  size?: number | string;
  /** Visually hidden accessible status label. Defaults to 'Loading'. */
  label?: string;
  /** Optional wrapper class name. */
  className?: string;
}

export function JoopmanLoader({
  size = 64,
  label = 'Loading',
  className = '',
}: JoopmanLoaderProps) {
  const dimension = typeof size === 'number' ? `${size}px` : size;
  const style: CSSProperties = {
    width: dimension,
    height: dimension,
  };

  return (
    <span
      role="status"
      aria-live="polite"
      style={style}
      className={`jm-loader inline-flex shrink-0 items-center justify-center ${className}`.trim()}
    >
      <svg
        viewBox="0 0 100 100"
        width={dimension}
        height={dimension}
        fill="none"
        aria-hidden="true"
        className="block h-full w-full overflow-visible"
      >
        <rect
          x="16"
          y="19"
          width="20"
          height="62"
          fill="#FDB209"
          fillOpacity="0.9"
          className="jm-loader-bar jm-loader-bar-yellow"
        />
        <rect
          x="39.5"
          y="19"
          width="20"
          height="62"
          fill="#D5131D"
          fillOpacity="0.9"
          className="jm-loader-bar jm-loader-bar-red"
        />
        <polygon
          points="63,19 83,19 83,69 71,81 63,81"
          fill="#0B793A"
          fillOpacity="0.9"
          className="jm-loader-bar jm-loader-bar-green"
        />
      </svg>
      <span className="sr-only">{label}</span>
    </span>
  );
}
