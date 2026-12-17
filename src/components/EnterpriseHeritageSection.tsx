import { RevealSection } from './RevealSection';
import { ImageReveal, ParallaxFrame, StaggerGrid, StaggerItem } from './MotionPrimitives';
import { HERITAGE_LAGOS_PHOTO } from '../data/businessDivisionPhotos';

interface EnterpriseHeritageSectionProps {
  id?: string;
  bgClassName?: string;
  topoDelay?: number;
}

export function EnterpriseHeritageSection({
  id = 'heritage',
  bgClassName = 'bg-white',
  topoDelay = 27,
}: EnterpriseHeritageSectionProps) {
  const topoSurface = bgClassName.includes('bg-white') ? 'white' : 'beige';

  return (
    <RevealSection
      id={id}
      topo={topoSurface}
      topoDelay={topoDelay}
      className={`scroll-mt-[84px] lg:scroll-mt-[96px] border-t border-[#E5E5E2] py-20 lg:py-28 ${bgClassName}`}
    >
      <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
          {/* Left: Real Lagos Photograph with bottom wipe reveal & gentle desktop parallax */}
          <div className="lg:col-span-6">
            <figure className="jm-card border border-[#E5E5E2] bg-white p-2 sm:p-3">
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#141416]">
                <ImageReveal className="h-full w-full">
                  <ParallaxFrame mode="section" maxOffset={30} className="h-full w-full">
                    <img
                      src={HERITAGE_LAGOS_PHOTO.src}
                      srcSet={HERITAGE_LAGOS_PHOTO.srcSet}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      alt={HERITAGE_LAGOS_PHOTO.alt}
                      loading="lazy"
                      decoding="async"
                      className={`block h-full w-full object-cover ${
                        HERITAGE_LAGOS_PHOTO.objectPositionClass || 'object-center'
                      }`}
                    />
                  </ParallaxFrame>
                </ImageReveal>
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
                  aria-hidden="true"
                />
                <figcaption className="pointer-events-none absolute bottom-3 left-3.5 text-xs font-medium tracking-[0.06em] text-white/95 drop-shadow-xs">
                  {HERITAGE_LAGOS_PHOTO.caption}
                </figcaption>
              </div>
            </figure>
          </div>

          {/* Right: Heading and Short Description */}
          <StaggerGrid className="lg:col-span-6">
            <StaggerItem>
              <div className="flex items-center gap-3">
                <span className="inline-block h-[2px] w-8 bg-[#FFC400] shrink-0" aria-hidden="true" />
                <p className="text-xs font-semibold tracking-[0.16em] text-[#0B0B0C] uppercase">
                  ENTERPRISE HERITAGE
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <h2 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
                Relaunched as JOOPMAN in 2018.
              </h2>
            </StaggerItem>

            <StaggerItem>
              <p className="mt-5 text-base leading-relaxed text-[#3A3A3E]">
                JOOPMAN is an integrated built-environment group uniting design, delivery and
                technology. One group, the same capabilities in every market—leading with what
                each country needs today across the United States, Nigeria and South Africa.
              </p>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </div>
    </RevealSection>
  );
}
