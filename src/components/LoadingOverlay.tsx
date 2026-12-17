import { JoopmanLoader } from './JoopmanLoader';

export interface LoadingOverlayProps {
  visible: boolean;
  label?: string;
}

export function LoadingOverlay({
  visible,
  label = 'Loading',
}: LoadingOverlayProps) {
  if (!visible) return null;

  return (
    <div
      className="jm-loading-overlay fixed inset-0 z-[9998] flex items-center justify-center"
      aria-busy="true"
    >
      <JoopmanLoader size={72} label={label} />
    </div>
  );
}
