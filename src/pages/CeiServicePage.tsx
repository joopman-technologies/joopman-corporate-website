import { useSearchParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  CheckCircle2,
  FileCheck2,
  Layers,
  Building,
  Route as RoadIcon,
  Cpu,
  Eye,
  Activity,
  ClipboardList,
  Compass,
} from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { BusinessCardSlideshow } from '../components/BusinessCardSlideshow';
import { RevealSection } from '../components/RevealSection';
import { PlatformWordmark } from '../components/PlatformWordmark';
import { TopoBackgroundLayer } from '../components/TopoBackgroundLayer';
import {
  ParallaxFrame,
  RevealBlock,
  StaggerGrid,
  StaggerItem,
} from '../components/MotionPrimitives';
import { useCms } from '../context/CmsContext';
import { getDivisionPhotos } from '../data/businessDivisionPhotos';

interface ServiceAreaDetail {
  id: string;
  title: string;
  icon: typeof ShieldCheck;
  tagline: string;
  summary: string;
  scopeItems: string[];
  fieldCheckpoints: string[];
}

const CEI_SERVICE_AREAS: ServiceAreaDetail[] = [
  {
    id: 'structural',
    title: 'Structural Inspection',
    icon: Building,
    tagline: 'Foundation, reinforced framing, and load-bearing integrity',
    summary:
      'Rigorous independent observation and verification of structural elements across each critical construction sequence to ensure compliance with approved structural designs and specifications.',
    scopeItems: [
      'Deep foundations, driven piles, drilled shafts, and spread footing subgrades',
      'Reinforced concrete formwork, rebar placement, clearance, and post-tensioning tendons',
      'Structural steel erection, bolt torque calibration, and certified weld visual inspections',
      'Load-bearing masonry, lintels, bond beams, and vertical reinforcement grouting',
      'Precast and prestressed concrete member installation and bearing seat alignment',
    ],
    fieldCheckpoints: [
      'Rebar size, grade, spacing, lap length, and clearance prior to concrete placement',
      'Concrete slump, temperature, air content, and cylinder compressive testing coordination',
      'Structural steel plumbness, member alignment, and base-plate grouting verification',
      'Shoring and reshoring sequence observation and load relief verification',
    ],
  },
  {
    id: 'residential-commercial',
    title: 'Residential and Commercial Inspection',
    icon: Layers,
    tagline: 'Multi-story commercial, multi-family, and community developments',
    summary:
      'Multidisciplinary field inspections across commercial facilities, hospitality structures, and residential communities, verifying construction quality and specification adherence from site preparation to closeout.',
    scopeItems: [
      'Subgrade stabilization, building pad compaction, and slab-on-grade preparation',
      'Exterior building envelope, weather-resistive barriers, flashing, and joint sealants',
      'Structural framing, shear walls, hold-downs, and roof truss anchorage verification',
      'Mechanical, electrical, plumbing, and fire-protection rough-in coordination inspections',
      'Accessibility path clearances, life-safety components, and door hardware compliance',
    ],
    fieldCheckpoints: [
      'Moisture barrier continuous continuity, overlap, and penetration sealing checks',
      'Fastener spacing, clip connections, and wind-load resistance hardware inspections',
      'Rated firewall assembly, draftstopping, and firestopping penetration reviews',
      'Pre-drywall structural inspection and substantial completion punch-list audits',
    ],
  },
  {
    id: 'bridge-roadway',
    title: 'Bridge and Roadway Inspection',
    icon: RoadIcon,
    tagline: 'Transportation corridors, pavement systems, and civil structures',
    summary:
      'Comprehensive civil infrastructure inspection tracking earthwork, subgrade compaction, asphalt and concrete pavement placement, drainage culverts, and bridge structural elements.',
    scopeItems: [
      'Earthwork clearing, grubbing, subgrade stabilization, and lime/cement treatment',
      'Aggregate base course placement, moisture-density testing, and thickness checks',
      'Hot-mix asphalt laydown, compaction rolling patterns, and paving temperature monitoring',
      'Cast-in-place and precast bridge substructures, abutments, piers, and bent caps',
      'Bridge deck rebar mat verification, concrete finishing, and expansion joint alignment',
    ],
    fieldCheckpoints: [
      'Nuclear gauge and sand-cone compaction density verification against specs',
      'Asphalt delivery ticket logging, mix temperature, and laydown rate control',
      'Bridge deck screed rail dry-run elevation checks and cover depth verification',
      'Stormwater culvert bedding, backfill compaction, and headwall construction inspection',
    ],
  },
  {
    id: 'its',
    title: 'Intelligent Transportation Systems (ITS) Inspection',
    icon: Cpu,
    tagline: 'Advanced traffic management and digital corridor infrastructure',
    summary:
      'Specialized field engineering inspection for technology-enabled transit corridors, verifying conduit networks, fiber-optic pathways, sensor loops, communication cabinets, and roadside devices.',
    scopeItems: [
      'Underground conduit trenching, directional drilling, and duct bank installation',
      'Fiber-optic cable pulling, bend-radius compliance, splice enclosures, and pull boxes',
      'Traffic monitoring CCTV poles, Dynamic Message Signs (DMS), and support structures',
      'Vehicle detection sensor loops, radar detection assemblies, and microwave sensors',
      'ITS field cabinet installation, electrical service connections, and grounding systems',
    ],
    fieldCheckpoints: [
      'Conduit trench depth, tracer wire continuity, and marker tape placement checks',
      'Fiber splice OTDR and optical power loss testing verification records',
      'Cabinet foundation anchor bolt pattern, conduit entry, and grounding resistance audits',
      'Overhead message sign truss structural connections and fastener torque checks',
    ],
  },
];

const INSPECTION_PHASES = [
  {
    step: '01',
    title: 'Pre-Construction Review',
    desc: 'Review approved plans, technical specifications, material submittals, and inspection test plans to establish quality benchmarks before field operations begin.',
  },
  {
    step: '02',
    title: 'Daily Field Observation',
    desc: 'Conduct systematic on-site inspections, log daily activity reports, verify labor and equipment resources, and confirm compliance with contract documents.',
  },
  {
    step: '03',
    title: 'Material Testing Coordination',
    desc: 'Monitor field sample collection for concrete, soil, aggregates, and asphalt, correlating certified laboratory test results with project specifications.',
  },
  {
    step: '04',
    title: 'Non-Conformance Resolution',
    desc: 'Identify, document, and track deviations immediately, working proactively with trade contractors and engineers of record to resolve items prior to subsequent trades.',
  },
  {
    step: '05',
    title: 'Closeout & As-Built Verification',
    desc: 'Perform final walkthroughs, compile comprehensive inspection records, verify punch-list completion, and confirm accurate as-built field redlines.',
  },
];

export function CeiServicePage() {
  const { cms } = useCms();
  const [searchParams, setSearchParams] = useSearchParams();
  const areaParam = searchParams.get('area');
  const activeArea =
    CEI_SERVICE_AREAS.find((a) => a.id === areaParam) || CEI_SERVICE_AREAS[0];
  const activeAreaId = activeArea.id;
  const setActiveAreaId = (id: string) => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!id || id === CEI_SERVICE_AREAS[0].id) next.delete('area');
        else next.set('area', id);
        return next;
      },
      { replace: true }
    );
  };
  const ceinspectorPlatform = cms.platforms.find((p) => p.id === 'platform-ceinspector');

  return (
    <>
      <SeoHead
        title="Construction Engineering & Inspection (CEI) | JOOPMAN"
        description="Professional construction engineering and inspection services supporting quality, safety and compliance throughout every stage of construction."
      />

      {/* HERO SECTION */}
      <section className="relative bg-[#0B0B0C] text-white overflow-hidden">
        <div className="mx-auto max-w-[1380px] px-6 py-14 lg:px-12 lg:py-20">
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-[0.14em] text-neutral-400">
            <Link
              to="/businesses"
              className="jm-link-underline inline-flex items-center gap-1.5 transition-colors hover:text-[#FFC400]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>OUR SERVICES</span>
            </Link>
            <span aria-hidden="true" className="text-neutral-600">/</span>
            <span className="text-[#FFC400]">CEI</span>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <RevealBlock className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#FFC400]/30 bg-[#FFC400]/10 px-3.5 py-1 text-xs font-semibold tracking-[0.16em] text-[#FFC400] uppercase">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                <span>QUALITY · SAFETY · COMPLIANCE</span>
              </div>

              <h1 className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] leading-[1.08]">
                Construction Engineering &amp; Inspection (CEI)
              </h1>

              <p className="max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
                Professional construction engineering and inspection services supporting quality,
                safety and compliance throughout every stage of construction.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link
                  to="/contact"
                  className="jm-btn inline-flex min-h-[48px] items-center justify-center gap-2.5 bg-[#E05206] px-7 py-3 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#C24504] whitespace-nowrap cursor-pointer"
                >
                  <span>CONTACT US</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>

                <a
                  href="#service-areas"
                  className="jm-btn inline-flex min-h-[48px] items-center justify-center gap-2 border border-neutral-700 bg-neutral-900/60 px-6 py-3 text-xs font-semibold tracking-[0.14em] text-neutral-200 transition-colors hover:border-white hover:text-white whitespace-nowrap cursor-pointer"
                >
                  <span>EXPLORE SERVICE AREAS</span>
                  <Compass className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </RevealBlock>

            <RevealBlock delay={0.1} className="lg:col-span-5">
              <div className="overflow-hidden border border-neutral-800 bg-[#12141C] shadow-2xl">
                <ParallaxFrame mode="hero" maxOffset={24}>
                  <BusinessCardSlideshow
                    slides={getDivisionPhotos('biz-cei', 'construction-engineering-inspection')}
                    fallbackVisualKey="cei_inspection_engineering"
                    fallbackAlt="JOOPMAN inspector in hard hat, safety glasses, hi-vis vest and fall-arrest harness working from an aerial lift beside bridge pylons in Miami"
                    divisionTitle="Construction Engineering & Inspection (CEI)"
                    aspectClassName="aspect-[16/11] w-full"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    imageWidths={[960, 1920]}
                    imageQuality={85}
                  />
                </ParallaxFrame>
              </div>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* OVERVIEW & CORE PILLARS */}
      <RevealSection topo="white" topoDelay={9} className="bg-white py-20 lg:py-24 border-b border-[#E5E5E2]">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <RevealBlock className="lg:col-span-5 space-y-4">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#E05206] uppercase">
                DISCIPLINED OVERSIGHT
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-[#0B0B0C] sm:text-3xl lg:text-4xl">
                Safeguarding Structural Integrity &amp; Project Quality
              </h2>
              <p className="text-sm leading-relaxed text-[#5C5C60] pt-2">
                Construction Engineering &amp; Inspection (CEI) provides an indispensable layer of
                accountability between engineering design documents and site execution. By placing
                experienced inspectors and technical observers directly on the ground, JOOPMAN
                verifies that materials, workmanship, and structural installations adhere strictly
                to project plans and building standards.
              </p>
            </RevealBlock>

            <StaggerGrid className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <StaggerItem className="flex">
                <div className="jm-card w-full border border-[#E5E5E2] bg-[#F6F6F4] p-6 space-y-3">
                  <div className="h-9 w-9 rounded-xs bg-[#0B0B0C] text-[#FFC400] flex items-center justify-center">
                    <Eye className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-base text-[#0B0B0C]">Independent Observation</h3>
                  <p className="text-xs leading-relaxed text-[#5C5C60]">
                    Objective field surveillance identifying discrepancies early before they evolve
                    into costly delays or structural non-compliance.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem className="flex">
                <div className="jm-card w-full border border-[#E5E5E2] bg-[#F6F6F4] p-6 space-y-3">
                  <div className="h-9 w-9 rounded-xs bg-[#0B0B0C] text-[#FFC400] flex items-center justify-center">
                    <Activity className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-base text-[#0B0B0C]">Quality Assurance</h3>
                  <p className="text-xs leading-relaxed text-[#5C5C60]">
                    Systematic sampling, testing coordination, and verification against engineered
                    tolerances and material specification limits.
                  </p>
                </div>
              </StaggerItem>

              <StaggerItem className="flex">
                <div className="jm-card w-full border border-[#E5E5E2] bg-[#F6F6F4] p-6 space-y-3">
                  <div className="h-9 w-9 rounded-xs bg-[#0B0B0C] text-[#FFC400] flex items-center justify-center">
                    <FileCheck2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <h3 className="font-semibold text-base text-[#0B0B0C]">Rigorous Reporting</h3>
                  <p className="text-xs leading-relaxed text-[#5C5C60]">
                    Comprehensive daily logs, photo documentation, non-conformance tracking, and clear
                    audit trails for stakeholders.
                  </p>
                </div>
              </StaggerItem>
            </StaggerGrid>
          </div>

          {ceinspectorPlatform && (
          <RevealBlock delay={0.1}>
            <div className="jm-card mt-10 flex flex-wrap items-center justify-between gap-4 border border-[#E5E5E2] bg-[#F6F6F4] px-6 py-4">
              <div className="flex flex-wrap items-center gap-3.5">
                {ceinspectorPlatform && (
                  <>
                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <PlatformWordmark
                        platform={ceinspectorPlatform}
                        size="sm"
                        variant="light"
                        className="shrink-0"
                      />
                      {ceinspectorPlatform.category && (
                        <span className="text-[11px] font-semibold tracking-[0.16em] text-[#5C5C60] uppercase">
                          {ceinspectorPlatform.category}
                        </span>
                      )}
                    </div>
                    <span className="hidden sm:block h-5 w-px bg-[#DCDCDA]" aria-hidden="true" />
                  </>
                )}
                <p className="text-sm text-[#1A1A1C]">
                  Our inspectors work in CEinspector, JOOPMAN&apos;s inspection app.
                </p>
              </div>
              <a
                href={ceinspectorPlatform?.url || 'https://ceinspector.app'}
                target="_blank"
                rel="noopener noreferrer"
                className="jm-btn jm-link-underline inline-flex items-center gap-1.5 text-xs font-semibold tracking-[0.14em] text-[#E05206] uppercase transition-colors hover:text-[#C24504] whitespace-nowrap shrink-0"
              >
                <span>Sign up</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </RevealBlock>
          )}
        </div>
      </RevealSection>

      {/* FOUR PRIMARY SERVICE AREAS */}
      <section id="service-areas" className="relative isolate overflow-hidden bg-[#F6F6F4] py-20 lg:py-28 scroll-mt-20">
        <TopoBackgroundLayer surface="beige" delaySeconds={37} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400] uppercase">
              SPECIALIZED SERVICE AREAS
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
              Comprehensive CEI Scope Across Disciplines
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C5C60]">
              From deep foundations to intelligent traffic sensors, our inspection services cover
              four critical domains of modern civil and vertical construction.
            </p>
          </RevealBlock>

          {/* Interactive Desktop / Tablet Tab Selectors */}
          <StaggerGrid className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CEI_SERVICE_AREAS.map((area) => {
              const Icon = area.icon;
              const isSelected = activeAreaId === area.id;
              return (
                <StaggerItem key={area.id} className="flex">
                  <button
                    type="button"
                    onClick={() => setActiveAreaId(area.id)}
                    className={`jm-card flex w-full flex-col text-left p-5 border transition-colors duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-[#0B0B0C] bg-[#0B0B0C] text-white shadow-md'
                        : 'border-[#DCDCDA] bg-white text-[#0B0B0C] hover:border-[#0B0B0C]'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <Icon
                        className={`h-5 w-5 ${isSelected ? 'text-[#FFC400]' : 'text-[#E05206]'}`}
                        aria-hidden="true"
                      />
                      {isSelected && (
                        <span className="text-[10px] font-mono tracking-widest text-[#FFC400] uppercase">
                          ACTIVE VIEW
                        </span>
                      )}
                    </div>
                    <h3 className="mt-4 font-semibold text-base leading-snug">{area.title}</h3>
                    <p
                      className={`mt-1.5 text-xs line-clamp-2 leading-relaxed ${
                        isSelected ? 'text-neutral-300' : 'text-[#78787E]'
                      }`}
                    >
                      {area.tagline}
                    </p>
                  </button>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          {/* Active Area Detail Box */}
          <div className="jm-card mt-8 border border-[#E5E5E2] bg-white p-8 sm:p-10 lg:p-12 shadow-xs">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] text-[#E05206] uppercase">
                    <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    <span>SERVICE AREA DETAIL</span>
                  </div>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-[#0B0B0C] sm:text-3xl">
                    {activeArea.title}
                  </h3>
                  <p className="mt-4 text-base leading-relaxed text-[#3A3A3E]">
                    {activeArea.summary}
                  </p>
                </div>

                <div className="border-t border-[#E5E5E2] pt-6">
                  <h4 className="text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase mb-4">
                    Inspection Scope &amp; Elements Covered
                  </h4>
                  <ul className="space-y-3">
                    {activeArea.scopeItems.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#27272A]">
                        <CheckCircle2
                          className="h-4 w-4 text-[#E05206] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="border border-[#E5E5E2] bg-[#F6F6F4] p-6 sm:p-7">
                  <div className="flex items-center gap-2 border-b border-[#DCDCDA] pb-3 text-xs font-semibold tracking-[0.14em] text-[#0B0B0C] uppercase">
                    <ClipboardList className="h-4 w-4 text-[#FFC400]" aria-hidden="true" />
                    <span>Critical Field Checkpoints</span>
                  </div>
                  <ul className="mt-4 space-y-3.5 text-xs text-[#3A3A3E]">
                    {activeArea.fieldCheckpoints.map((cp, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B0B0C]" />
                        <span>{cp}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-[#DCDCDA] pt-5">
                    <Link
                      to="/contact"
                      className="jm-btn inline-flex w-full min-h-[44px] items-center justify-center gap-2 bg-[#E05206] px-5 py-2.5 text-xs font-semibold tracking-[0.14em] text-white transition-colors hover:bg-[#C24504]"
                    >
                      <span>ENQUIRE ABOUT {activeArea.title.toUpperCase()}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Complete 4-Grid Static Fallback for Print / Quick Skimming */}
          <div className="mt-14 pt-10 border-t border-[#E5E5E2]">
            <p className="text-xs font-semibold tracking-[0.14em] text-[#5C5C60] uppercase mb-6">
              All 4 CEI Service Areas at a Glance
            </p>
            <StaggerGrid className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {CEI_SERVICE_AREAS.map((area) => (
                <StaggerItem key={`summary-${area.id}`} className="flex">
                  <div className="jm-card w-full border border-[#E5E5E2] bg-white p-6">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#E05206]" />
                      <h4 className="font-semibold text-base text-[#0B0B0C]">{area.title}</h4>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[#5C5C60]">{area.summary}</p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </div>
      </section>

      {/* CEI INSPECTION LIFECYCLE */}
      <RevealSection topo="white" topoDelay={66} className="bg-white py-20 lg:py-28 border-b border-[#E5E5E2]">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#E05206] uppercase">
              METHODOLOGY
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0B0B0C] sm:text-4xl">
              Lifecycle Inspection Workflow
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#5C5C60]">
              Our inspection process follows an organized, repeatable framework ensuring thorough
              accountability from pre-construction to project handover.
            </p>
          </RevealBlock>

          <StaggerGrid className="mt-12 grid grid-cols-1 md:grid-cols-5 gap-6">
            {INSPECTION_PHASES.map((phase) => (
              <StaggerItem key={phase.step} className="flex">
                <div className="jm-card relative w-full border border-[#E5E5E2] bg-[#F6F6F4] p-6 flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-2xl font-bold text-[#E05206] block mb-3">
                      {phase.step}
                    </span>
                    <h3 className="font-semibold text-sm text-[#0B0B0C] leading-snug">
                      {phase.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[#5C5C60]">
                      {phase.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </RevealSection>

      {/* DEDICATED "CONTACT US" CALL TO ACTION */}
      <section className="bg-[#0B0B0C] text-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="flex flex-col justify-between gap-8 border-b border-neutral-800 pb-12 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#FFC400] uppercase mb-3">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>CONNECT WITH OUR CEI TEAM</span>
              </div>
              <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Ready to Discuss Your Inspection Requirements?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                Contact JOOPMAN to review project specifications, establish inspection protocols,
                or discuss specialized structural, roadway, commercial, or ITS field engineering oversight.
              </p>
            </div>

            <div className="shrink-0">
              <Link
                to="/contact"
                className="jm-btn inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#E05206] px-8 py-3.5 text-xs font-semibold tracking-[0.16em] text-white transition-colors hover:bg-[#C24504] whitespace-nowrap cursor-pointer"
              >
                <span>CONTACT US</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </RevealBlock>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 text-xs text-neutral-400">
            <p>
              Direct Corporate Enquiries:{' '}
              <a
                href="mailto:contact@joopman.co"
                className="jm-link-underline font-medium text-white underline decoration-neutral-600 underline-offset-4 hover:text-[#E05206]"
              >
                contact@joopman.co
              </a>
            </p>
            <p className="text-neutral-500 text-[11px]">
              Independent field observation and engineering verification.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
