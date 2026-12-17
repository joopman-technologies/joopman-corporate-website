export type TopoSurface = 'white' | 'beige';

interface TopoBackgroundLayerProps {
  surface?: TopoSurface;
  delaySeconds?: number;
}

export function TopoBackgroundLayer({
  surface = 'white',
  delaySeconds = 0,
}: TopoBackgroundLayerProps) {
  const surfaceClass =
    surface === 'beige' ? 'joopman-topo-surface-beige' : 'joopman-topo-surface-white';
  const normalizedDelay = delaySeconds > 0 ? -delaySeconds : delaySeconds;

  return (
    <div
      aria-hidden="true"
      className="joopman-topo-mask pointer-events-none absolute inset-0 z-0 overflow-hidden select-none"
    >
      <div
        className={`joopman-topo-drift absolute -inset-[20%] ${surfaceClass}`}
        style={normalizedDelay !== 0 ? { animationDelay: `${normalizedDelay}s` } : undefined}
      />
    </div>
  );
}
