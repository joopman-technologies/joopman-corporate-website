import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { RevealSection } from '../components/RevealSection';
import {
  ImageReveal,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { VISION_SECTORS, buildUnsplashImageProps } from '../data/visionSectors';

export function VisionPage() {
  return (
    <>
      <SeoHead
        title="Our Founding Ideology | JOOPMAN"
        description="Before our divisions, platforms and projects, JOOPMAN began with one idea: build the foundations people need to live, power, feed and move."
      />

      {/* Hero */}
      <section className="bg-[#0B0B0C] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock y={18} duration={0.65}>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400] uppercase">
              OUR FOUNDING IDEOLOGY
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              The Vision That Built JOOPMAN
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Before our divisions, platforms and projects, JOOPMAN began with one idea: build the
              foundations people need to live, power, feed and move. These four pillars remain the
              compass for everything we do.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Four Founding Pillar Blocks — Alternating Image Left / Right */}
      {VISION_SECTORS.map((sector, index) => {
        const isEven = index % 2 === 0;
        const topoSurface = isEven ? 'white' : 'beige';
        const sectionBg = isEven ? 'bg-white' : 'bg-[#F6F6F4]';
        const imageProps = buildUnsplashImageProps(sector.imageBaseUrl);

        return (
          <RevealSection
            key={sector.id}
            id={sector.id}
            topo={topoSurface}
            topoDelay={12 + index * 17}
            className={`scroll-mt-[88px] lg:scroll-mt-[100px] border-t border-[#E5E5E2] ${sectionBg} py-20 lg:py-28`}
          >
            <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
              <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
                {/* Text Column */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <StaggerGrid>
                    <StaggerItem>
                      <p className="text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                        {sector.eyebrow}
                      </p>
                    </StaggerItem>
                    <StaggerItem>
                      <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
                        {sector.title}
                      </h2>
                    </StaggerItem>
                    <StaggerItem>
                      <p className="mt-5 max-w-xl text-base leading-relaxed text-[#3A3A3E] sm:text-lg">
                        {sector.description}
                      </p>
                    </StaggerItem>
                  </StaggerGrid>
                </div>

                {/* Image Column */}
                <div className={`lg:col-span-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  <div className="jm-card overflow-hidden border border-[#E5E5E2] bg-[#141416]">
                    <ImageReveal className="aspect-[16/10] w-full">
                      <img
                        src={imageProps.src}
                        srcSet={imageProps.srcSet}
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        alt={sector.alt}
                        loading="lazy"
                        decoding="async"
                        className="jm-card-media h-full w-full object-cover"
                      />
                    </ImageReveal>
                  </div>
                </div>
              </div>
            </div>
          </RevealSection>
        );
      })}

      {/* Closing Statement & Partnership CTA Band */}
      <RevealSection className="bg-[#1A1A1C] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <RevealBlock className="max-w-2xl">
              <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#FFC400] uppercase">
                OUR FOUNDING IDEOLOGY
              </p>
              <p className="mb-4 text-base leading-relaxed text-neutral-300">
                From this vision came{' '}
                <Link
                  to="/businesses"
                  className="jm-link-underline font-medium text-white underline decoration-neutral-500 underline-offset-4 transition-colors hover:text-[#FFC400]"
                >
                  our divisions
                </Link>
                ,{' '}
                <Link
                  to="/technology"
                  className="jm-link-underline font-medium text-white underline decoration-neutral-500 underline-offset-4 transition-colors hover:text-[#FFC400]"
                >
                  our platforms
                </Link>{' '}
                and our projects.
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Partner with us on what comes next
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.1} className="shrink-0">
              <Link
                to="/contact"
                className="jm-btn inline-flex min-h-[48px] items-center justify-center gap-3 bg-[#E05206] px-8 py-3.5 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#C24504] whitespace-nowrap shrink-0"
              >
                <span>Discuss a partnership</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </RevealBlock>
          </div>
        </div>
      </RevealSection>
    </>
  );
}
