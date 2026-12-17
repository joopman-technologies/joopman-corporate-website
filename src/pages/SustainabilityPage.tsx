import { Link } from 'react-router-dom';
import { ArrowRight, Leaf, Sun, Droplets, Wind, Recycle, CheckCircle2 } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BusinessCardSlideshow } from '../components/BusinessCardSlideshow';
import { NewsletterSection } from '../components/NewsletterSection';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import {
  ParallaxFrame,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { SUSTAINABILITY_STEWARDSHIP_SLIDES } from '../data/businessDivisionPhotos';

export function SustainabilityPage() {
  const commitments = [
    {
      icon: Sun,
      index: '01',
      title: 'Passive Solar & Thermal Envelope',
      description:
        'Designing exterior building envelopes, brise-soleil sunshading, and high-performance fenestration to drastically reduce operational mechanical cooling loads across tropical and temperate climates.',
    },
    {
      icon: Leaf,
      index: '02',
      title: 'Embodied Carbon Reduction',
      description:
        'Prioritizing supplementary cementitious materials (slag, fly ash), regionally sourced aggregates, and structural optimization to lower embodied greenhouse gas emissions.',
    },
    {
      icon: Droplets,
      index: '03',
      title: 'Water Resilience & Stormwater',
      description:
        'Incorporating rainwater harvesting cisterns, permeable pavements, bioswales, and water-efficient fixtures to protect municipal reserves and mitigate localized flooding.',
    },
    {
      icon: Wind,
      index: '04',
      title: 'Natural Ventilation & Indoor Air Quality',
      description:
        'Optimizing airflow channels, stack ventilation, and low-VOC interior paints, sealants, and finishes to foster healthy living and working environments for occupants.',
    },
    {
      icon: Recycle,
      index: '05',
      title: 'Responsible Construction Waste Diversion',
      description:
        'Enforcing on-site material sorting, recycling structural scrap metals, and partnering with certified recyclers to minimize landfill contributions during active construction.',
    },
    {
      icon: CheckCircle2,
      index: '06',
      title: 'Green Certification Alignment',
      description:
        'Supporting clients seeking LEED, EDGE (Excellence in Design for Greater Efficiencies), and national energy benchmark verifications from preconstruction through commissioning.',
    },
  ];

  return (
    <>
      <SeoHead />

      {/* Hero */}
      <section className="bg-[#0B0B0C] text-white">
        <div className="mx-auto max-w-[1380px] px-6 py-16 lg:px-12 lg:py-24">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">SUSTAINABILITY AT JOOPMAN</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Building for Long-Term Durability and Environmental Responsibility.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              Sustainable construction is not an afterthought or an add-on. At JOOPMAN, it is embedded in how
              we orient buildings, detail thermal envelopes, manage stormwater, and choose materials designed
              to endure for generations.
            </p>
          </RevealBlock>
        </div>
        <ParallaxFrame mode="hero" maxOffset={32}>
          <BusinessCardSlideshow
            slides={SUSTAINABILITY_STEWARDSHIP_SLIDES}
            fallbackVisualKey="sustainability_green_building"
            fallbackAlt="Eco-conscious architectural complex with integrated solar canopies and lush green courtyards"
            divisionTitle="Sustainability at JOOPMAN"
            aspectClassName="aspect-[16/9] sm:aspect-[21/9] max-h-[500px] w-full"
            sizes="100vw"
            overlayContainerClassName="mx-auto flex max-w-[1380px] items-end justify-between gap-4 px-6 pb-4 sm:pb-6 lg:px-12"
          />
        </ParallaxFrame>
      </section>

      {/* Philosophy Statement */}
      <section className="relative isolate overflow-hidden border-b border-neutral-200 bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={10} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-[0.18em] text-neutral-500">OUR PERSPECTIVE</span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                True Sustainability Begins with Longevity
              </h2>
            </RevealBlock>
            <RevealBlock delay={0.1} className="space-y-6 text-base leading-relaxed text-neutral-700 lg:col-span-7">
              <p>
                The most sustainable building is one that remains structurally sound, functionally adaptable,
                and aesthetically valued fifty years after delivery. A premature building failure or major repair
                wastes far more energy and material than any operational efficiency can offset.
              </p>
              <p>
                Whether supporting commercial hospitality projects in the United States or
                design-and-build homes and block manufacturing in Nigeria, our teams balance passive
                environmental intelligence—such as natural shading and cross-ventilation—with
                resilient engineering suited to local climates.
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Six Sustainability Focus Areas */}
      <section className="relative isolate overflow-hidden bg-neutral-50 py-16 lg:py-24">
        <TopoBackgroundLayer surface="beige" delaySeconds={36} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="border-b border-neutral-200 pb-8">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">FRAMEWORK</span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Key Action Areas
            </h2>
          </RevealBlock>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {commitments.map((item) => {
              const Icon = item.icon;
              return (
                <StaggerItem key={item.title} className="flex">
                  <div className="jm-card flex w-full flex-col justify-between border border-neutral-200 bg-white p-8 transition-colors duration-200 hover:border-neutral-900">
                    <div>
                      <div className="flex items-center justify-start">
                        <Icon className="h-6 w-6 text-[#FFC400]" strokeWidth={1.5} />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-neutral-900">
                        {item.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-neutral-600">{item.description}</p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Regional Approach Highlight */}
      <section className="relative isolate overflow-hidden bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={68} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <StaggerGrid className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <StaggerItem className="flex">
              <div className="jm-card w-full border border-neutral-200 p-8 lg:p-12">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">CLIMATE RESPONSIVE</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-neutral-900">
                  Tropical Resilience in West Africa
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                  In Nigeria, high ambient temperatures and heavy monsoon precipitation require strategic passive
                  shading, deep eaves, high-performance waterproofing membranes, and robust stormwater channels to
                  prevent water intrusion and minimize dependence on emergency power grids.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-neutral-700">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#FFC400]" />
                    Deep cantilevered sunscreens reducing solar heat gain
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#FFC400]" />
                    Engineered drainage swales and retention infrastructure
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#FFC400]" />
                    Locally sourced durable masonry and stone finishes
                  </li>
                </ul>
              </div>
            </StaggerItem>

            <StaggerItem className="flex">
              <div className="jm-card w-full border border-neutral-200 p-8 lg:p-12">
                <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">ENERGY EFFICIENCY</span>
                <h3 className="mt-4 font-display text-2xl font-semibold text-neutral-900">
                  Envelope & Mechanical Standards in the US
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-neutral-600">
                  Across commercial and hospitality developments in North America, we prioritize tight building
                  envelopes, variable refrigerant flow (VRF) mechanical systems, energy recovery ventilators, and
                  smart energy metering that reduce operational carbon and operating expenses for asset managers.
                </p>
                <ul className="mt-6 space-y-2.5 text-xs text-neutral-700">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#FFC400]" />
                    Continuous thermal insulation eliminating thermal bridging
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#FFC400]" />
                    High-efficiency mechanical systems with sub-metering
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 bg-[#FFC400]" />
                    Commissioning support for LEED and regional green codes
                  </li>
                </ul>
              </div>
            </StaggerItem>
          </StaggerGrid>
        </div>
      </section>

      {/* Projects Showcase CTA */}
      <section className="bg-neutral-900 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">OUR PORTFOLIO</span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Explore Sustainable Solutions Across Real Projects
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/projects"
                className="jm-btn inline-flex items-center gap-2 border border-white px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-neutral-900"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="jm-btn inline-flex items-center gap-2 bg-[#E05206] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504]"
              >
                <span>Enquire With Us</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </RevealBlock>
        </div>
      </section>

      {/* Newsletter */}
      <NewsletterSection compact={true} />
    </>
  );
}
