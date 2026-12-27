import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { PlatformWordmark } from '../components/PlatformWordmark';
import { RevealSection } from '../components/RevealSection';
import {
  ImageReveal,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

const ROBOTICS_POINTS = [
  'Autonomous site walks',
  'Progress and reality capture',
  'Safer access to hazardous areas',
];

export function TechnologyPage() {
  const { cms } = useCms();

  const jooprPlatform = cms.platforms.find((p) => p.id === 'platform-joopr');
  const ceinspectorPlatform = cms.platforms.find((p) => p.id === 'platform-ceinspector');

  const jooprUrl = jooprPlatform?.url || 'https://joopr.io';
  const ceinspectorUrl = ceinspectorPlatform?.url || 'https://ceinspector.app';

  return (
    <>
      <SeoHead
        title="Technology | JOOPMAN"
        description="Digital platforms developed by JOOPMAN to run factories, projects and inspections."
      />

      {/* Hero */}
      <section className="bg-[#0B0B0C] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock y={18} duration={0.65}>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400] uppercase">
              TECHNOLOGY AT JOOPMAN
            </p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Software Built by JOOPMAN
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Digital platforms developed by JOOPMAN to run factories, projects and inspections.
            </p>
          </RevealBlock>
        </div>
      </section>

      {/* Section 1: ROBOTICS */}
      <RevealSection id="robotics" topo="white" topoDelay={11} className="scroll-mt-[84px] lg:scroll-mt-[96px] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-7">
              <RevealBlock>
                <p className="text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
                  ROBOTICS
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
                  Construction Robotics
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#3A3A3E] sm:text-lg">
                  JOOPMAN deploys quadruped site robots to walk active jobsites, capture progress and
                  scan conditions in areas that are hard or unsafe to reach, feeding that data back to
                  our project and inspection teams.
                </p>
              </RevealBlock>

              <StaggerGrid className="mt-8 space-y-3">
                {ROBOTICS_POINTS.map((point, index) => (
                  <StaggerItem key={point}>
                    <div className="jm-card flex items-center gap-3.5 border border-[#E5E5E2] bg-[#F6F6F4] px-6 py-4">
                      <span className="font-mono text-xs font-semibold text-[#E05206] tabular-nums">
                        0{index + 1}
                      </span>
                      <span className="text-sm font-medium text-[#0B0B0C]">{point}</span>
                    </div>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </div>

            <div className="lg:col-span-5">
              <figure className="jm-card overflow-hidden border border-[#E5E5E2] bg-[#141416]">
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <ImageReveal className="h-full w-full">
                    <img
                      src="https://images.unsplash.com/photo-1786673606192-15138f83ec2d?auto=format&fit=crop&w=1600&q=85"
                      srcSet="https://images.unsplash.com/photo-1786673606192-15138f83ec2d?auto=format&fit=crop&w=800&q=85 800w, https://images.unsplash.com/photo-1786673606192-15138f83ec2d?auto=format&fit=crop&w=1600&q=85 1600w"
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      alt="Quadruped site robot walking on a concrete surface"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-[center_62%]"
                    />
                  </ImageReveal>
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
                    aria-hidden="true"
                  />
                  <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-4 text-xs font-medium tracking-[0.06em] text-white/95 drop-shadow-xs">
                    Quadruped site robot
                  </figcaption>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </RevealSection>

      {/* Section 2: SOFTWARE & APPLICATIONS */}
      <RevealSection id="platforms" topo="beige" topoDelay={39} className="scroll-mt-[84px] lg:scroll-mt-[96px] border-t border-[#E5E5E2] bg-[#F6F6F4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="border-b border-[#DCDCDA] pb-6">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
              SOFTWARE &amp; APPLICATIONS
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
              Platforms We Build and Run
            </h2>
          </RevealBlock>

          <StaggerGrid className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {cms.platforms.map((platform) => (
              <StaggerItem key={platform.id} className="flex">
                <article className="jm-card flex w-full flex-col justify-between border border-[#E5E5E2] bg-white p-8 sm:p-10 lg:p-12">
                  <div>
                    <h3 aria-label={platform.name} className="flex flex-wrap items-center gap-3.5">
                      <PlatformWordmark platform={platform} size="lg" />
                      {platform.category && (
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#5C5C60] uppercase">
                          {platform.category}
                        </span>
                      )}
                    </h3>
                    <p className="mt-5 max-w-md text-base leading-relaxed text-[#3A3A3E]">
                      {platform.description}
                    </p>
                  </div>

                  <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-[#E5E5E2] pt-6">
                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="jm-btn inline-flex min-h-[46px] items-center justify-center gap-2 bg-[#E05206] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white uppercase transition-colors hover:bg-[#C24504] whitespace-nowrap"
                    >
                      <span>Sign up</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>

                    <a
                      href={platform.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="jm-link-underline text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase underline decoration-[#C8C8C4] underline-offset-4 transition-colors hover:text-[#E05206] hover:decoration-[#E05206]"
                    >
                      Log in
                    </a>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* Section 3: MANAGEMENT & TRACKING */}
      <RevealSection id="tracking" topo="white" topoDelay={67} className="scroll-mt-[84px] lg:scroll-mt-[96px] border-t border-[#E5E5E2] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#E05206] uppercase">
              MANAGEMENT &amp; TRACKING
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
              Connected Project Tracking
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#3A3A3E] sm:text-lg">
              {ceinspectorPlatform ? (
                <>
                  Our platforms connect the field, the factory and the office. JOOPR tracks factory
                  operations, orders and customers; CEinspector tracks inspections and field reports;
                  site robotics feed progress data into both.
                </>
              ) : (
                <>
                  Our platforms connect the field, the factory and the office. JOOPR tracks factory
                  operations, orders and customers; site robotics feed progress data into it.
                </>
              )}
            </p>
          </RevealBlock>

          {/* 3-Step Connected Flow */}
          <StaggerGrid className="mt-12 flex flex-col items-stretch gap-4 md:flex-row md:items-stretch">
            {/* Step 1: Site robotics */}
            <StaggerItem className="flex flex-1">
              <div className="jm-card flex w-full flex-col justify-between border border-[#E5E5E2] bg-[#F6F6F4] p-7">
                <div className="flex min-h-[16px] items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#E05206]">01</span>
                </div>
                <p className="mt-4 font-display text-lg font-semibold text-[#0B0B0C]">
                  Site robotics <span className="text-[#E05206]" aria-hidden="true">&rarr;</span>{' '}
                  <span className="font-normal text-[#3A3A3E]">capture</span>
                </p>
              </div>
            </StaggerItem>

            {/* Flow Arrow 1 -> 2 */}
            <div
              className="flex items-center justify-center self-center text-[#E05206] shrink-0"
              aria-hidden="true"
            >
              <ArrowDown className="h-5 w-5 md:hidden" />
              <ArrowRight className="hidden h-5 w-5 md:block" />
            </div>

            {ceinspectorPlatform && (
              <>
            {/* Step 2: CEinspector */}
            <StaggerItem className="flex flex-1">
              <a
                href={ceinspectorUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="jm-card group flex w-full flex-col justify-between border border-[#E5E5E2] bg-[#F6F6F4] p-7 transition-colors hover:border-[#0B0B0C] hover:bg-white"
              >
                <div className="flex min-h-[16px] items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#E05206]">02</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#5C5C60] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-[#E05206]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 font-display text-lg font-semibold text-[#0B0B0C] transition-colors group-hover:text-[#E05206]">
                  CEinspector <span className="text-[#E05206]" aria-hidden="true">&rarr;</span>{' '}
                  <span className="font-normal text-[#3A3A3E]">inspect and report</span>
                </p>
              </a>
            </StaggerItem>

            {/* Flow Arrow 2 -> 3 */}
            <div
              className="flex items-center justify-center self-center text-[#E05206] shrink-0"
              aria-hidden="true"
            >
              <ArrowDown className="h-5 w-5 md:hidden" />
              <ArrowRight className="hidden h-5 w-5 md:block" />
            </div>

              </>
            )}

            {/* Step 3: JOOPR */}
            <StaggerItem className="flex flex-1">
              <a
                href={jooprUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="jm-card group flex w-full flex-col justify-between border border-[#E5E5E2] bg-[#F6F6F4] p-7 transition-colors hover:border-[#0B0B0C] hover:bg-white"
              >
                <div className="flex min-h-[16px] items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-[#E05206]">
                    {ceinspectorPlatform ? '03' : '02'}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#5C5C60] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1 group-hover:text-[#E05206]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-4 font-display text-lg font-semibold text-[#0B0B0C] transition-colors group-hover:text-[#E05206]">
                  JOOPR <span className="text-[#E05206]" aria-hidden="true">&rarr;</span>{' '}
                  <span className="font-normal text-[#3A3A3E]">operations and customers</span>
                </p>
              </a>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </RevealSection>
    </>
  );
}
