import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCms, isVerifiedCmsValue } from '../context/CmsContext';
import { SeoHead } from '../components/SeoHead';
import { AboutStoryBanner } from '../components/AboutStoryBanner';
import { RevealSection } from '../components/RevealSection';
import { NewsletterSection } from '../components/NewsletterSection';
import { EnterpriseHeritageSection } from '../components/EnterpriseHeritageSection';
import {
  ParallaxFrame,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';

export function AboutPage() {
  const { cms } = useCms();

  const coreValues = [
    {
      index: '01',
      title: 'Integrity & Accountability',
      description:
        'Transparent communication, honest scheduling, and dependable commitments across owners, partners, consultants, and trade teams.',
    },
    {
      index: '02',
      title: 'Uncompromising Safety',
      description:
        'Every person on a JOOPMAN site deserves safe working conditions, structured hazard planning, and attentive daily supervision.',
    },
    {
      index: '03',
      title: 'Architectural & Structural Quality',
      description:
        'Craftsmanship verified at every stage—from foundational earthworks and structural framing to final architectural detailing.',
    },
    {
      index: '04',
      title: 'Practical Innovation',
      description:
        'Deploying BIM, Virtual Design and Construction, and aerial mapping where digital precision improves real-world buildability.',
    },
    {
      index: '05',
      title: 'Environmental & Community Care',
      description:
        'Respecting surrounding neighborhoods, local workforces, and natural resources throughout construction and building operation.',
    },
    {
      index: '06',
      title: 'Cross-Regional Collaboration',
      description:
        'Connecting market perspective and operational standards seamlessly across the United States, Nigeria and South Africa.',
    },
  ];

  return (
    <>
      <SeoHead />

      {/* Page Hero */}
      <section className="bg-[#0B0B0C] text-white">
        <div className="mx-auto max-w-[1380px] px-6 py-16 lg:px-12 lg:py-24">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">ABOUT JOOPMAN</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Built on a 1979 Family-Enterprise Heritage. Relaunched as JOOPMAN in 2018.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              JOOPMAN is an integrated built-environment group uniting construction, architecture,
              project management, engineering support, and digital technology across the United
              States, Nigeria and South Africa.
            </p>
          </RevealBlock>
        </div>
        <ParallaxFrame mode="hero" maxOffset={32}>
          <AboutStoryBanner />
        </ParallaxFrame>
      </section>

      {/* Company Overview & Purpose */}
      <RevealSection topo="white" topoDelay={7} className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">OUR PURPOSE</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0B0B0C]">
                Creating Enduring Places &amp; Infrastructure
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-8 space-y-6 text-base leading-relaxed text-[#3A3A3E]">
              <p>
                JOOPMAN exists to deliver buildings, neighborhoods, and civic spaces that stand the
                test of time—structurally, functionally, and architecturally. By coordinating
                design, engineering support, digital modeling, and construction execution within a
                unified practice, we help clients move from early concept to completed structure with
                clarity and confidence.
              </p>
              <p>
                From technology, digital delivery and project inspection in the United States to
                custom homes, design-and-build construction and concrete block production in
                Nigeria, and real estate in South Africa, our focus remains constant: disciplined
                planning, safe job sites, and faithful execution.
              </p>
            </RevealBlock>
          </div>
        </div>
      </RevealSection>

      {/* Enterprise Heritage */}
      <EnterpriseHeritageSection id="heritage" bgClassName="bg-[#F6F6F4]" topoDelay={24} />

      {/* Heritage Distinction: 1979 vs 2018 */}
      <RevealSection topo="beige" topoDelay={41} className="border-t border-[#E5E5E2] bg-[#F6F6F4] py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="max-w-3xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">
              LINEAGE &amp; EVOLUTION
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
              Since 1979: Understanding Our Heritage and Our 2018 Relaunch
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#4A4A4E]">
              JOOPMAN maintains a clear historical distinction between the founding family business
              and the contemporary JOOPMAN brand identity:
            </p>
          </RevealBlock>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <StaggerItem className="flex">
              <div className="jm-card w-full border border-[#E5E5E2] bg-white p-8 sm:p-10">
                <span className="font-mono text-3xl font-medium text-[#FFC400] tabular-nums">
                  1979
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-[#0B0B0C]">
                  Founding Family-Enterprise Heritage
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#4A4A4E]">
                  Our family-business heritage in construction and contracting began in 1979 (prior to
                  the adoption of the JOOPMAN brand name). Across decades of practical field work,
                  that founding enterprise cultivated deep respect for structural durability, honest
                  material stewardship, and long-standing client relationships.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="flex">
              <div className="jm-card w-full border border-[#E5E5E2] bg-white p-8 sm:p-10">
                <span className="font-mono text-3xl font-medium text-[#FFC400] tabular-nums">
                  2018
                </span>
                <h3 className="mt-4 text-2xl font-semibold text-[#0B0B0C]">
                  The JOOPMAN Brand Relaunch
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#4A4A4E]">
                  In 2018, the enterprise relaunched under the unified <strong>JOOPMAN</strong>{' '}
                  identity—expanding beyond traditional contracting to integrate architectural design,
                  project and construction management, Building Information Modeling (BIM/VDC), drone
                  surveying, and sustainable building practices across an international footprint.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* Values Grid */}
      <RevealSection topo="white" topoDelay={58} className="border-t border-[#E5E5E2] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">
              GUIDING PRINCIPLES
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
              Core Values
            </h2>
          </RevealBlock>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-px border border-[#E5E5E2] bg-[#E5E5E2] sm:grid-cols-2 lg:grid-cols-3">
            {coreValues.map((val) => (
              <StaggerItem key={val.title} className="bg-white">
                <div className="jm-card h-full bg-white p-8">
                  <h3 className="text-lg font-semibold text-[#0B0B0C]">{val.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C60]">{val.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* Quality, Safety & Community Responsibility */}
      <RevealSection className="bg-[#0B0B0C] py-20 text-white lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <StaggerGrid className="grid grid-cols-1 gap-12 lg:grid-cols-3">
            <StaggerItem className="flex">
              <div className="jm-card w-full border border-neutral-800 bg-[#121214] p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#FFC400]">QUALITY</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Built Right the First Time
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                  Quality at JOOPMAN begins in pre-construction review—verifying drawings, resolving
                  multidisciplinary clashes digitally, inspecting incoming materials, and conducting
                  staged field benchmarks before subsequent trades proceed.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="flex">
              <div className="jm-card w-full border border-neutral-800 bg-[#121214] p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#FFC400]">SAFETY</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Proactive Site Stewardship
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                  We plan logistics, access scaffolding, equipment movement, and daily task briefings
                  proactively—and utilize aerial drone inspections for elevated visual assessments
                  wherever practical to reduce unnecessary work-at-height exposure.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem className="flex">
              <div className="jm-card w-full border border-neutral-800 bg-[#121214] p-8">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#FFC400]">COMMUNITY</p>
                <h3 className="mt-3 text-2xl font-semibold text-white">
                  Responsible Local Impact
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-300">
                  Construction shapes neighborhoods long after project handover. JOOPMAN prioritizes
                  respectful site operations, trade skill development, responsible sourcing, and
                  enduring civic value in the communities where we operate.
                </p>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* International Presence & Leadership Governance */}
      <RevealSection id="global" topo="white" topoDelay={76} className="scroll-mt-[84px] lg:scroll-mt-[96px] border-t border-[#E5E5E2] bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12 space-y-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">
                INTERNATIONAL OUTLOOK
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0B0B0C]">
                United States, Nigeria &amp; South Africa Presence
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4A4E]">
                One group, the same capabilities in every market. In each country we lead with what
                that market needs today.
              </p>
            </RevealBlock>

            <StaggerGrid className="lg:col-span-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              <StaggerItem className="flex">
                <div className="jm-card w-full border border-[#E5E5E2] bg-[#F6F6F4] p-7">
                  <h3 className="text-lg font-semibold text-[#0B0B0C]">
                    {cms.contact.unitedStates.regionName}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">
                    {cms.contact.unitedStates.summary}
                  </p>
                  {isVerifiedCmsValue(cms.contact.unitedStates.addressPlaceholder) && (
                    <p className="mt-4 text-xs text-[#78787E]">
                      {cms.contact.unitedStates.addressPlaceholder}
                    </p>
                  )}
                </div>
              </StaggerItem>

              <StaggerItem className="flex">
                <div className="jm-card w-full border border-[#E5E5E2] bg-[#F6F6F4] p-7">
                  <h3 className="text-lg font-semibold text-[#0B0B0C]">
                    {cms.contact.nigeria.regionName}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">
                    {cms.contact.nigeria.summary}
                  </p>
                  {isVerifiedCmsValue(cms.contact.nigeria.addressPlaceholder) && (
                    <p className="mt-4 text-xs text-[#78787E]">
                      {cms.contact.nigeria.addressPlaceholder}
                    </p>
                  )}
                </div>
              </StaggerItem>

              <StaggerItem className="flex">
                <div className="jm-card w-full border border-[#E5E5E2] bg-[#F6F6F4] p-7">
                  <h3 className="text-lg font-semibold text-[#0B0B0C]">
                    {cms.contact.southAfrica.regionName}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A4A4E]">
                    {cms.contact.southAfrica.summary}
                  </p>
                  {isVerifiedCmsValue(cms.contact.southAfrica.addressPlaceholder) && (
                    <p className="mt-4 text-xs text-[#78787E]">
                      {cms.contact.southAfrica.addressPlaceholder}
                    </p>
                  )}
                  {isVerifiedCmsValue(cms.contact.southAfrica.ppraFfcNumber) && (
                    <div className="mt-4 text-xs leading-relaxed text-[#5C5C60]">
                      <p className="font-medium text-[#0B0B0C]">Registered with the PPRA</p>
                      <p>FFC No. {cms.contact.southAfrica.ppraFfcNumber?.trim()}</p>
                    </div>
                  )}
                </div>
              </StaggerItem>
            </StaggerGrid>
          </div>

          <div id="governance" className="scroll-mt-[88px] lg:scroll-mt-[100px] border-t border-[#E5E5E2] pt-16 grid grid-cols-1 gap-10 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.16em] text-[#FFC400]">LEADERSHIP</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0B0B0C]">
                Executive Governance
              </h2>
            </RevealBlock>

            <RevealBlock delay={0.08} className="lg:col-span-8">
              <div className="jm-card border border-[#E5E5E2] bg-[#F6F6F4] p-8">
                <p className="text-base leading-relaxed text-[#3A3A3E]">
                  JOOPMAN’s leadership unites multidisciplinary experience across architectural
                  design, commercial project delivery, civil construction, and digital engineering.
                </p>
                <div className="mt-6">
                  <Link
                    to="/contact"
                    className="jm-btn inline-flex min-h-[44px] items-center gap-2 bg-[#E05206] px-6 py-2.5 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#C24504]"
                  >
                    <span>CONNECT WITH LEADERSHIP</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </RevealSection>

      <NewsletterSection />
    </>
  );
}
