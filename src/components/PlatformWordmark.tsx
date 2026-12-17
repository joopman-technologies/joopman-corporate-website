import { SoftwarePlatform } from '../types/cms';
import { useTheme } from '../context/ThemeContext';

interface PlatformWordmarkProps {
  platform: SoftwarePlatform;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
  className?: string;
}

export function PlatformWordmark({
  platform,
  size = 'lg',
  variant = 'light',
  className = '',
}: PlatformWordmarkProps) {
  const { isDark } = useTheme();
  const useDarkLogo = variant === 'dark' || isDark;

  const imageSrc = useDarkLogo
    ? platform.logoImageDark || platform.logoImage
    : platform.logoImage;

  if (imageSrc) {
    const imgHeightClass = size === 'sm' ? 'h-[22px]' : 'h-8';
    return (
      <img
        src={imageSrc}
        alt={platform.name}
        className={`block ${imgHeightClass} w-auto max-w-none object-contain ${className}`}
      />
    );
  }

  const textSizeClass =
    size === 'sm'
      ? 'text-xl'
      : size === 'md'
        ? 'text-2xl sm:text-[1.75rem]'
        : 'text-3xl sm:text-4xl';

  const lightSurfaceWordmarkText = isDark ? 'text-[#f2f2f2]' : 'text-[#0B0B0C]';
  const wordmarkTextClass = variant === 'dark' ? 'text-white' : lightSurfaceWordmarkText;

  if (platform.logoStyle === 'ceinspector') {
    const prefix = platform.logoText.slice(0, 2) || 'CE';
    const rest = platform.logoText.slice(2) || 'inspector';
    return (
      <span
        className={`inline-flex items-baseline font-display font-bold tracking-tight leading-none ${textSizeClass} ${className}`}
      >
        <span className="text-[#E8772E]">{prefix}</span>
        <span className={wordmarkTextClass}>{rest}</span>
      </span>
    );
  }

  return (
    <span
      className={`inline-flex items-baseline font-display font-bold tracking-tight leading-none ${wordmarkTextClass} ${textSizeClass} ${className}`}
    >
      {platform.logoText}
    </span>
  );
}
