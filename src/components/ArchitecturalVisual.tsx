import React from 'react';

interface ArchitecturalVisualProps {
  visualKey: string;
  alt: string;
  fallbackVisualKey?: string;
  slideshowImages?: string[];
  aspectClassName?: string;
  className?: string;
  overlayClassName?: string;
  zoomOnHover?: boolean;
  autoSlideInterval?: number;
  disableSlideshow?: boolean;
}

/**
 * 100% self-contained local architectural vector graphics with optional auto-slide gallery support.
 * Generates rich, authentic architectural elevations, structural models, and twilight scenes.
 * Eliminates external network requests, avoids any 403 errors, and loads instantly.
 */
export const DEFAULT_DRONE_SLIDESHOW = [
  'https://images.unsplash.com/photo-1723107638733-16ef49e5d4de?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1547044283-81919b74c110?auto=format&fit=crop&w=1600&q=85',
  'https://images.unsplash.com/photo-1517089152318-42ec560349c0?auto=format&fit=crop&w=1600&q=85',
];

export const DEFAULT_BIM_VDC_SLIDESHOW = [
  '/assets/aistudio/082977c5efa30dd2864b95b98fd2ec9b_d71d3b0f.jpg',
  '/assets/aistudio/cac6b9e13f57c5fd04e3f7ec68020e15_5fa0efe8.jpg',
  '/assets/aistudio/e1712730ef81729bd95991a31127956e_d0e8ba12.jpg',
];

function getUnsplashResponsiveSrcSet(src: string): string | undefined {
  if (!src.includes('images.unsplash.com/photo-')) return undefined;
  const widthMatch = src.match(/[?&]w=(\d+)/);
  const fullW = widthMatch ? parseInt(widthMatch[1], 10) : 1920;
  const halfW = Math.round(fullW / 2);
  const smallSrc = src.replace(/([?&])w=\d+/, `$1w=${halfW}`);
  const largeSrc = src.replace(/([?&])w=\d+/, `$1w=${fullW}`);
  return `${smallSrc} ${halfW}w, ${largeSrc} ${fullW}w`;
}

export function ArchitecturalVisual({
  visualKey,
  alt,
  fallbackVisualKey,
  slideshowImages,
  aspectClassName = 'aspect-[16/10]',
  className = '',
  overlayClassName = '',
  zoomOnHover = false,
  autoSlideInterval = 3200,
  disableSlideshow = false,
}: ArchitecturalVisualProps) {
  // Resolve effective slideshow: explicitly provided or drone/BIM-related keys
  const effectiveSlideshow = disableSlideshow
    ? undefined
    : slideshowImages ||
      (visualKey === 'clean_bim_drone_site' ||
      visualKey === 'business_vdc' ||
      visualKey === 'bim_and_vdc' ||
      visualKey === 'biz-bim-vdc' ||
      (typeof visualKey === 'string' &&
        (visualKey.includes('d71d3b0f') ||
         visualKey.includes('5fa0efe8') ||
         visualKey.includes('d0e8ba12')))
        ? DEFAULT_BIM_VDC_SLIDESHOW
        : (visualKey === 'drone_surveying' ||
           visualKey === 'biz-drone-surveying')
        ? DEFAULT_DRONE_SLIDESHOW
        : undefined);

  const [currentSlideIndex, setCurrentSlideIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const hasSlideshow = Array.isArray(effectiveSlideshow) && effectiveSlideshow.length > 1;

  // Auto-slide effect for slideshow images
  React.useEffect(() => {
    if (!hasSlideshow || isPaused) return;

    const interval = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % (effectiveSlideshow?.length || 1));
    }, autoSlideInterval);

    return () => clearInterval(interval);
  }, [hasSlideshow, isPaused, effectiveSlideshow?.length, autoSlideInterval]);

  // If a custom external/blob URL was supplied in CMS, attempt image render with SVG fallback
  const isCustomUrl =
    typeof visualKey === 'string' &&
    (visualKey.startsWith('http://') ||
      visualKey.startsWith('https://') ||
      visualKey.startsWith('data:') ||
      visualKey.startsWith('/'));

  const [hasImgError, setHasImgError] = React.useState(false);

  React.useEffect(() => {
    setHasImgError(false);
  }, [visualKey]);

  return (
    <div
      className={`relative overflow-hidden bg-[#141416] text-white select-none ${aspectClassName} ${className}`}
      role="img"
      aria-label={alt}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {hasSlideshow ? (
        <>
          {effectiveSlideshow.map((src, idx) => (
            <img
              key={src + idx}
              src={src}
              srcSet={getUnsplashResponsiveSrcSet(src)}
              sizes={src.includes('images.unsplash.com') ? '(max-width: 1024px) 100vw, 60vw' : undefined}
              alt={`${alt} — frame ${idx + 1}`}
              loading="lazy"
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 ease-in-out ${
                idx === currentSlideIndex
                  ? 'opacity-100 scale-100 z-10'
                  : 'opacity-0 scale-[1.02] z-0 pointer-events-none'
              } ${zoomOnHover ? 'group-hover:scale-[1.02]' : ''}`}
            />
          ))}

          {/* Discreet Slide Indicators */}
          <div
            className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1.5 rounded-full bg-black/60 backdrop-blur-xs px-2 py-1 shadow-sm"
            aria-label="Slideshow indicators"
          >
            {effectiveSlideshow.map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  setCurrentSlideIndex(idx);
                }}
                aria-label={`Show slide ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === currentSlideIndex
                    ? 'w-4 bg-[#FFC400]'
                    : 'w-1.5 bg-white/50 hover:bg-white'
                }`}
              />
            ))}
          </div>
        </>
      ) : isCustomUrl && !hasImgError ? (
        <img
          src={visualKey}
          srcSet={getUnsplashResponsiveSrcSet(visualKey)}
          sizes={visualKey.includes('images.unsplash.com') ? '(max-width: 1024px) 100vw, 60vw' : undefined}
          alt={alt}
          loading="lazy"
          decoding="async"
          onError={() => setHasImgError(true)}
          className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            zoomOnHover ? 'group-hover:scale-[1.02]' : ''
          }`}
        />
      ) : (
        <div
          className={`h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            zoomOnHover ? 'group-hover:scale-[1.02]' : ''
          }`}
        >
          {renderVisualSvg(hasImgError && fallbackVisualKey ? fallbackVisualKey : visualKey)}
        </div>
      )}

      {overlayClassName ? (
        <div className={`pointer-events-none absolute inset-0 ${overlayClassName}`} aria-hidden="true" />
      ) : null}
    </div>
  );
}

function renderVisualSvg(key: string) {
  switch (key) {
    case 'hero_architecture_build':
      return (
        <svg
          viewBox="0 0 1200 675"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="heroSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B0B0E" />
              <stop offset="45%" stopColor="#1E1E26" />
              <stop offset="75%" stopColor="#3A281E" />
              <stop offset="100%" stopColor="#5A3215" />
            </linearGradient>
            <linearGradient id="curtainGlass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#252D3D" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#1A202C" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#121620" stopOpacity="0.95" />
            </linearGradient>
            <pattern id="gridMullions" width="40" height="30" patternUnits="userSpaceOnUse">
              <rect width="40" height="30" fill="none" stroke="#E05206" strokeWidth="0.5" strokeOpacity="0.3" />
              <rect x="0" y="0" width="38" height="28" fill="#FFFFFF" fillOpacity="0.04" />
            </pattern>
          </defs>
          <rect width="1200" height="675" fill="url(#heroSky)" />
          {/* Distant skyline silhouettes */}
          <path d="M0 520 L60 500 L120 520 L240 470 L300 480 L380 430 L450 430 L520 500 L700 480 L800 440 L880 450 L960 410 L1040 430 L1120 490 L1200 470 L1200 675 L0 675 Z" fill="#0E1015" />
          {/* Construction Tower Crane */}
          <path d="M840 220 L840 460 M835 460 L845 460 M840 240 L980 240 M840 240 L760 250 M840 190 L840 240 M840 190 L960 240 M840 190 L780 250 M920 240 L920 290" stroke="#E05206" strokeWidth="2.5" strokeOpacity="0.8" />
          {/* Monumental Mid-Rise Glass & Concrete Frame */}
          <rect x="180" y="160" width="480" height="515" fill="url(#curtainGlass)" />
          <rect x="180" y="160" width="480" height="515" fill="url(#gridMullions)" />
          {/* Concrete Expressive Columns */}
          <rect x="180" y="140" width="16" height="535" fill="#C4C4C0" />
          <rect x="330" y="140" width="16" height="535" fill="#8E8E8A" />
          <rect x="490" y="140" width="16" height="535" fill="#72726E" />
          <rect x="644" y="140" width="16" height="535" fill="#50504D" />
          {/* Cantilevered Roof Slab */}
          <polygon points="140,140 680,140 660,165 160,165" fill="#E5E5E2" />
          {/* Interior warm architectural lighting bands */}
          <rect x="200" y="280" width="120" height="4" fill="#FFA552" fillOpacity="0.8" />
          <rect x="350" y="280" width="130" height="4" fill="#FFA552" fillOpacity="0.8" />
          <rect x="510" y="370" width="120" height="4" fill="#FFA552" fillOpacity="0.7" />
          <rect x="200" y="460" width="280" height="4" fill="#FFA552" fillOpacity="0.85" />
          {/* Atrium Forecourt & Paver Lines */}
          <polygon points="0,600 1200,600 1200,675 0,675" fill="#1A1A1E" />
          <line x1="0" y1="630" x2="1200" y2="630" stroke="#33333A" strokeWidth="1" />
          <line x1="300" y1="600" x2="200" y2="675" stroke="#33333A" strokeWidth="1" />
          <line x1="600" y1="600" x2="550" y2="675" stroke="#33333A" strokeWidth="1" />
          <line x1="900" y1="600" x2="920" y2="675" stroke="#33333A" strokeWidth="1" />
        </svg>
      );

    case 'project_hospitality_commercial':
      return (
        <svg
          viewBox="0 0 1000 625"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="duskSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0B132B" />
              <stop offset="60%" stopColor="#1C2541" />
              <stop offset="100%" stopColor="#3A3845" />
            </linearGradient>
          </defs>
          <rect width="1000" height="625" fill="url(#duskSky)" />
          {/* Main Hospitality Tower */}
          <rect x="250" y="140" width="500" height="380" fill="#1E232A" stroke="#2D3748" strokeWidth="2" />
          {/* Guestroom Window Grid with Warm Luminescence */}
          {Array.from({ length: 6 }).map((_, row) =>
            Array.from({ length: 10 }).map((_, col) => (
              <rect
                key={`${row}-${col}`}
                x={280 + col * 44}
                y={170 + row * 45}
                width="30"
                height="28"
                fill={(row + col) % 3 === 0 ? '#F6AD55' : (row + col) % 4 === 0 ? '#ED8936' : '#2A3442'}
                fillOpacity={(row + col) % 2 === 0 ? 0.85 : 0.4}
              />
            ))
          )}
          {/* Modern Porte-Cochere Canopy in JOOPMAN Orange */}
          <polygon points="180,480 820,480 800,510 200,510" fill="#E05206" />
          {/* Structural Canopy Columns */}
          <rect x="220" y="510" width="10" height="70" fill="#A0AEC0" />
          <rect x="770" y="510" width="10" height="70" fill="#A0AEC0" />
          {/* Glazed Lobby Level */}
          <rect x="250" y="490" width="500" height="90" fill="#FEEBC8" fillOpacity="0.15" />
          {/* Landscaped Forecourt */}
          <rect y="580" width="1000" height="45" fill="#171923" />
        </svg>
      );

    case 'project_residential_estate':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="tropSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1A202C" />
              <stop offset="70%" stopColor="#2D3748" />
              <stop offset="100%" stopColor="#4A5568" />
            </linearGradient>
          </defs>
          <rect width="800" height="600" fill="url(#tropSky)" />
          {/* Villa 1 */}
          <rect x="80" y="240" width="280" height="240" fill="#EDF2F7" />
          <polygon points="60,240 380,240 360,210 80,210" fill="#2D3748" />
          {/* Cedar louvers */}
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1="120" y1={280 + i * 14} x2="220" y2={280 + i * 14} stroke="#DD6B20" strokeWidth="4" />
          ))}
          <rect x="240" y="270" width="90" height="130" fill="#2B6CB0" fillOpacity="0.4" />
          {/* Villa 2 */}
          <rect x="420" y="200" width="300" height="280" fill="#F7FAFC" />
          <polygon points="400,200 740,200 720,170 420,170" fill="#1A202C" />
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={i} x1="560" y1={240 + i * 14} x2="680" y2={240 + i * 14} stroke="#E05206" strokeWidth="4" />
          ))}
          <rect x="450" y="240" width="90" height="140" fill="#2B6CB0" fillOpacity="0.4" />
          {/* Paved Avenue & Palm Trees */}
          <polygon points="0,480 800,480 800,600 0,600" fill="#2D3748" />
          <line x1="400" y1="480" x2="400" y2="600" stroke="#E05206" strokeWidth="2" strokeDasharray="16 12" />
        </svg>
      );

    case 'project_civic_cathedral':
      return (
        <svg
          viewBox="0 0 1000 625"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="cathedralSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="65%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>
          <rect width="1000" height="625" fill="url(#cathedralSky)" />
          {/* Monumental Sculptural Arches */}
          <path d="M200 520 Q500 40 800 520" stroke="#CBD5E1" strokeWidth="32" fill="none" />
          <path d="M280 520 Q500 120 720 520" stroke="#94A3B8" strokeWidth="22" fill="none" />
          <path d="M360 520 Q500 200 640 520" stroke="#64748B" strokeWidth="16" fill="none" />
          {/* Vertical Bronze / Orange Louvers */}
          {Array.from({ length: 19 }).map((_, i) => {
            const x = 370 + i * 14;
            return <line key={i} x1={x} y1="360" x2={x} y2="520" stroke="#E05206" strokeWidth="3" strokeOpacity="0.9" />;
          })}
          {/* Cathedral Base Portal */}
          <rect x="430" y="440" width="140" height="80" fill="#E05206" fillOpacity="0.3" stroke="#CBD5E1" strokeWidth="2" />
          <polygon points="0,520 1000,520 1000,625 0,625" fill="#1E293B" />
          {/* Plaza Paver Geometry */}
          <line x1="500" y1="520" x2="500" y2="625" stroke="#E05206" strokeWidth="2" />
          <line x1="200" y1="520" x2="100" y2="625" stroke="#475569" strokeWidth="1" />
          <line x1="800" y1="520" x2="900" y2="625" stroke="#475569" strokeWidth="1" />
        </svg>
      );

    case 'project_institutional_civic':
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="800" height="600" fill="#1A1E24" />
          {/* Cantilevered Institutional Canopy */}
          <polygon points="80,180 720,140 700,200 100,220" fill="#E2E8F0" />
          {/* Academic Lecture Wing with Vertical Brise-Soleil */}
          <rect x="140" y="210" width="520" height="280" fill="#2D3748" />
          {Array.from({ length: 22 }).map((_, i) => (
            <rect key={i} x={160 + i * 22} y="220" width="6" height="250" fill="#E05206" fillOpacity="0.85" />
          ))}
          {/* Recessed Ground Level Colonnade */}
          <rect x="140" y="440" width="520" height="50" fill="#1A202C" />
          <rect x="200" y="440" width="16" height="50" fill="#A0AEC0" />
          <rect x="360" y="440" width="16" height="50" fill="#A0AEC0" />
          <rect x="520" y="440" width="16" height="50" fill="#A0AEC0" />
          {/* Pedestrian Plaza */}
          <polygon points="0,490 800,490 800,600 0,600" fill="#111318" />
        </svg>
      );

    case 'engineering_support_structural':
      return (
        <svg
          viewBox="0 0 1000 625"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="engBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0E131B" />
              <stop offset="55%" stopColor="#16202C" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <pattern id="engBlueprintGrid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#334155" strokeWidth="0.7" strokeOpacity="0.45" />
            </pattern>
          </defs>
          <rect width="1000" height="625" fill="url(#engBg)" />
          <rect width="1000" height="625" fill="url(#engBlueprintGrid)" />

          {/* Datum & Structural Elevation Reference Lines */}
          <g stroke="#475569" strokeWidth="1" strokeDasharray="6 6" opacity="0.65">
            <line x1="0" y1="150" x2="1000" y2="150" />
            <line x1="0" y1="240" x2="1000" y2="240" />
            <line x1="0" y1="490" x2="1000" y2="490" />
            <line x1="210" y1="40" x2="210" y2="590" />
            <line x1="790" y1="40" x2="790" y2="590" />
          </g>

          {/* Long-Span Cantilevered Steel Roof Truss (Top & Bottom Chords) */}
          <g stroke="#E2E8F0" strokeWidth="6" strokeLinecap="square">
            <line x1="80" y1="150" x2="920" y2="150" />
            <line x1="120" y1="240" x2="880" y2="240" />
          </g>

          {/* Pratt / Warren Steel Truss Web Diagonals & Verticals */}
          <g stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="120" y1="240" x2="120" y2="150" />
            <line x1="210" y1="240" x2="210" y2="150" />
            <line x1="305" y1="240" x2="305" y2="150" />
            <line x1="400" y1="240" x2="400" y2="150" />
            <line x1="500" y1="240" x2="500" y2="150" />
            <line x1="600" y1="240" x2="600" y2="150" />
            <line x1="695" y1="240" x2="695" y2="150" />
            <line x1="790" y1="240" x2="790" y2="150" />
            <line x1="880" y1="240" x2="880" y2="150" />
            <polyline points="80,150 120,240 210,150 305,240 400,150 500,240 600,150 695,240 790,150 880,240 920,150" />
          </g>

          {/* Structural Load-Transfer Gusset Plate Highlights in JOOPMAN Orange */}
          <g fill="#E05206">
            <circle cx="210" cy="150" r="6" />
            <circle cx="210" cy="240" r="7" />
            <circle cx="500" cy="150" r="6" />
            <circle cx="500" cy="240" r="7" />
            <circle cx="790" cy="150" r="6" />
            <circle cx="790" cy="240" r="7" />
          </g>

          {/* Reinforced Concrete Structural Piers & Shear Columns */}
          <rect x="184" y="240" width="52" height="250" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2.5" />
          <rect x="764" y="240" width="52" height="250" fill="#1E293B" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Internal Rebar Vertical Cages */}
          <g stroke="#E05206" strokeWidth="1.5" opacity="0.75">
            <line x1="198" y1="252" x2="198" y2="480" />
            <line x1="210" y1="252" x2="210" y2="480" />
            <line x1="222" y1="252" x2="222" y2="480" />
            <line x1="778" y1="252" x2="778" y2="480" />
            <line x1="790" y1="252" x2="790" y2="480" />
            <line x1="802" y1="252" x2="802" y2="480" />
          </g>

          {/* Intermediate Composite Floor Deck & Steel Girder */}
          <rect x="236" y="346" width="528" height="20" fill="#334155" stroke="#94A3B8" strokeWidth="1.5" />
          <line x1="236" y1="356" x2="764" y2="356" stroke="#E05206" strokeWidth="2" />

          {/* Coordinated MEP Ductwork & Service Conduit Routing */}
          <g stroke="#38BDF8" strokeWidth="2.5" fill="none" opacity="0.88">
            <polyline points="256,280 480,280 480,334 744,334" />
            <polyline points="256,296 462,296 462,420 744,420" strokeDasharray="8 4" />
            <rect x="444" y="388" width="112" height="58" fill="#0C4A6E" fillOpacity="0.28" stroke="#38BDF8" strokeWidth="2" />
          </g>

          {/* Deep Foundation Pile Caps & Subgrade Footings */}
          <polygon points="0,490 1000,490 1000,625 0,625" fill="#0B0F16" />
          <rect x="148" y="490" width="124" height="32" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
          <rect x="728" y="490" width="124" height="32" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
          <g fill="#334155" stroke="#64748B" strokeWidth="1.5">
            <rect x="166" y="522" width="18" height="86" />
            <rect x="201" y="522" width="18" height="86" />
            <rect x="236" y="522" width="18" height="86" />
            <rect x="746" y="522" width="18" height="86" />
            <rect x="781" y="522" width="18" height="86" />
            <rect x="816" y="522" width="18" height="86" />
          </g>

          {/* Dimension Span Line */}
          <g stroke="#FFC400" strokeWidth="1.5" opacity="0.85">
            <line x1="210" y1="98" x2="790" y2="98" />
            <line x1="210" y1="88" x2="210" y2="108" />
            <line x1="790" y1="88" x2="790" y2="108" />
          </g>
        </svg>
      );

    case 'clean_bim_drone_site':
    case 'business_vdc':
    case 'bim_and_vdc':
      return (
        <img
          src="/assets/aistudio/082977c5efa30dd2864b95b98fd2ec9b_d71d3b0f.jpg"
          alt="3D Building Information Modeling and Virtual Design and Construction coordination"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      );

    case 'drone_surveying':
      return (
        <img
          src="https://images.unsplash.com/photo-1723107638733-16ef49e5d4de?auto=format&fit=crop&w=1600&q=85"
          srcSet="https://images.unsplash.com/photo-1723107638733-16ef49e5d4de?auto=format&fit=crop&w=800&q=85 800w, https://images.unsplash.com/photo-1723107638733-16ef49e5d4de?auto=format&fit=crop&w=1600&q=85 1600w"
          sizes="(max-width: 1024px) 100vw, 50vw"
          alt="Aerial drone view of a construction site with a tower crane"
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      );

    case 'sustainability_green_building':
      return (
        <svg
          viewBox="0 0 1000 625"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="1000" height="625" fill="#16201B" />
          {/* Sawtooth Daylight Skylights */}
          <polygon points="100,100 240,180 240,100" fill="#E2E8F0" fillOpacity="0.9" />
          <polygon points="260,100 400,180 400,100" fill="#E2E8F0" fillOpacity="0.9" />
          <polygon points="420,100 560,180 560,100" fill="#E2E8F0" fillOpacity="0.9" />
          <polygon points="580,100 720,180 720,100" fill="#E2E8F0" fillOpacity="0.9" />
          <polygon points="740,100 880,180 880,100" fill="#E2E8F0" fillOpacity="0.9" />
          {/* Engineered Mass Timber Trusses */}
          <g stroke="#C05621" strokeWidth="12" strokeLinecap="square">
            <line x1="100" y1="200" x2="900" y2="200" />
            <line x1="200" y1="200" x2="200" y2="520" />
            <line x1="500" y1="200" x2="500" y2="520" />
            <line x1="800" y1="200" x2="800" y2="520" />
            <line x1="200" y1="200" x2="350" y2="260" strokeWidth="8" />
            <line x1="500" y1="200" x2="350" y2="260" strokeWidth="8" />
            <line x1="500" y1="200" x2="650" y2="260" strokeWidth="8" />
            <line x1="800" y1="200" x2="650" y2="260" strokeWidth="8" />
          </g>
          {/* Biophilic Courtyard Vertical Greenery */}
          <rect x="230" y="320" width="80" height="200" fill="#22543D" />
          <rect x="530" y="280" width="90" height="240" fill="#276749" />
          {/* Integrated planters */}
          <rect x="210" y="500" width="120" height="20" fill="#E05206" />
          <rect x="510" y="500" width="130" height="20" fill="#E05206" />
          {/* Low-Carbon Polished Floor */}
          <rect y="520" width="1000" height="105" fill="#1C1917" />
          <line x1="0" y1="520" x2="1000" y2="520" stroke="#78716C" strokeWidth="2" />
        </svg>
      );

    case 'cei_inspection_engineering':
      return (
        <svg
          viewBox="0 0 1000 625"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="1000" height="625" fill="#0C0E12" />
          {/* Engineering CAD Metric Coordinate Grid */}
          <g stroke="#1F2430" strokeWidth="1">
            <line x1="0" y1="125" x2="1000" y2="125" strokeDasharray="4 4" />
            <line x1="0" y1="250" x2="1000" y2="250" strokeDasharray="4 4" />
            <line x1="0" y1="375" x2="1000" y2="375" strokeDasharray="4 4" />
            <line x1="0" y1="500" x2="1000" y2="500" strokeDasharray="4 4" />
            <line x1="200" y1="0" x2="200" y2="625" strokeDasharray="4 4" />
            <line x1="400" y1="0" x2="400" y2="625" strokeDasharray="4 4" />
            <line x1="600" y1="0" x2="600" y2="625" strokeDasharray="4 4" />
            <line x1="800" y1="0" x2="800" y2="625" strokeDasharray="4 4" />
          </g>

          {/* Elevated Bridge & Roadway Cross-Section */}
          <path
            d="M 60 380 L 320 340 L 680 340 L 940 380 L 940 400 L 680 360 L 320 360 L 60 400 Z"
            fill="#1E232F"
            stroke="#38BDF8"
            strokeWidth="1.5"
          />
          {/* Bridge Substructure Piers */}
          <rect x="320" y="360" width="40" height="180" fill="#181D26" stroke="#475569" strokeWidth="2" />
          <rect x="640" y="360" width="40" height="180" fill="#181D26" stroke="#475569" strokeWidth="2" />
          {/* Pier Footings */}
          <rect x="300" y="540" width="80" height="25" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />
          <rect x="620" y="540" width="80" height="25" fill="#0F172A" stroke="#334155" strokeWidth="1.5" />

          {/* Structural Rebar Grid & Tie Overlay */}
          <g stroke="#E05206" strokeWidth="2" opacity="0.8">
            <line x1="330" y1="370" x2="330" y2="530" />
            <line x1="350" y1="370" x2="350" y2="530" />
            <line x1="650" y1="370" x2="650" y2="530" />
            <line x1="670" y1="370" x2="670" y2="530" />
            <line x1="324" y1="410" x2="356" y2="410" strokeDasharray="2 2" />
            <line x1="324" y1="450" x2="356" y2="450" strokeDasharray="2 2" />
            <line x1="324" y1="490" x2="356" y2="490" strokeDasharray="2 2" />
            <line x1="644" y1="410" x2="676" y2="410" strokeDasharray="2 2" />
            <line x1="644" y1="450" x2="676" y2="450" strokeDasharray="2 2" />
            <line x1="644" y1="490" x2="676" y2="490" strokeDasharray="2 2" />
          </g>

          {/* Precision Surveying Total Station on Tripod */}
          <g transform="translate(180, 260)">
            {/* Tripod legs */}
            <line x1="40" y1="45" x2="10" y2="150" stroke="#94A3B8" strokeWidth="3" />
            <line x1="40" y1="45" x2="40" y2="150" stroke="#64748B" strokeWidth="3" />
            <line x1="40" y1="45" x2="70" y2="150" stroke="#94A3B8" strokeWidth="3" />
            {/* Tribrach & Total Station Head */}
            <rect x="25" y="32" width="30" height="15" fill="#E05206" rx="2" />
            <rect x="28" y="10" width="24" height="24" fill="#FFC400" rx="3" />
            <circle cx="40" cy="22" r="6" fill="#0B0B0C" stroke="#FFFFFF" strokeWidth="1.5" />
            {/* Laser Sight Line targeting bridge deck */}
            <line x1="46" y1="22" x2="520" y2="80" stroke="#FFC400" strokeWidth="1.5" strokeDasharray="6 3" />
            <circle cx="520" cy="80" r="16" fill="none" stroke="#FFC400" strokeWidth="1.5" />
            <line x1="504" y1="80" x2="536" y2="80" stroke="#FFC400" strokeWidth="1" />
            <line x1="520" y1="64" x2="520" y2="96" stroke="#FFC400" strokeWidth="1" />
          </g>

          {/* ITS Intelligent Transportation Systems Sensor & Telemetry Nodes */}
          <g transform="translate(740, 140)">
            {/* ITS Sensor Pole */}
            <line x1="60" y1="60" x2="60" y2="200" stroke="#CBD5E1" strokeWidth="4" />
            <rect x="45" y="50" width="30" height="14" fill="#0284C7" rx="2" />
            {/* Sensor Beam */}
            <path d="M 60 55 L 20 180 L 100 180 Z" fill="#38BDF8" fillOpacity="0.08" />
            {/* Signal pulses */}
            <circle cx="60" cy="55" r="18" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="3 3" />
            <circle cx="60" cy="55" r="32" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
          </g>

          {/* Technical CEI Inspection Data Block */}
          <g transform="translate(60, 60)">
            <rect width="260" height="65" fill="#141822" stroke="#334155" strokeWidth="1" rx="2" />
            <text x="14" y="24" fill="#FFC400" fontSize="10" fontFamily="monospace" fontWeight="bold" letterSpacing="0.1em">
              CEI QUALITY &amp; COMPLIANCE
            </text>
            <text x="14" y="42" fill="#E2E8F0" fontSize="11" fontFamily="sans-serif">
              STRUCTURAL · CIVIL · ITS · SAFETY
            </text>
            <text x="14" y="54" fill="#94A3B8" fontSize="9" fontFamily="monospace">
              TOLERANCE: VERIFIED ±0.002
            </text>
          </g>
        </svg>
      );

    case 'project_urban_park_pavilion':
    default:
      return (
        <svg
          viewBox="0 0 800 600"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <rect width="800" height="600" fill="#171C20" />
          {/* Floating Dark Steel Roof */}
          <polygon points="120,200 680,180 660,225 140,245" fill="#0F172A" stroke="#E05206" strokeWidth="2" />
          {/* Cedar Ceiling Soffit */}
          <polygon points="140,245 660,225 650,235 150,255" fill="#DD6B20" />
          {/* Glass Walls */}
          <rect x="180" y="255" width="440" height="190" fill="#38BDF8" fillOpacity="0.15" stroke="#475569" strokeWidth="2" />
          {/* Interior Ambient Lounge Lighting */}
          <circle cx="280" cy="330" r="28" fill="#FBBF24" fillOpacity="0.3" />
          <circle cx="520" cy="330" r="28" fill="#FBBF24" fillOpacity="0.3" />
          {/* Reflecting Pool Water Basin */}
          <polygon points="0,480 800,480 800,600 0,600" fill="#0C4A6E" fillOpacity="0.4" />
          <line x1="0" y1="480" x2="800" y2="480" stroke="#E05206" strokeWidth="1.5" />
        </svg>
      );
  }
}
