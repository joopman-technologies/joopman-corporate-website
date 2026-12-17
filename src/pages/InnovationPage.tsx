import { Link } from 'react-router-dom';
import { ArrowRight, Layers, Cpu, Eye, Compass, ShieldCheck, Database } from 'lucide-react';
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
import {
  DIGITAL_DELIVERY_SLIDES,
  INNOVATION_HERO_SLIDES,
} from '../data/businessDivisionPhotos';

export function InnovationPage() {
  const pillars = [
    {
      icon: Layers,
      index: '01',
      title: 'Building Information Modeling (BIM)',
      description:
        'Coordinating multi-discipline federated 3D models before ground-breaking to detect structural, mechanical, electrical, and plumbing clashes prior to site execution.',
      bullets: [
        'Multi-trade clash detection and geometric coordination',
        'LOD 300 to LOD 400 fabrication-ready models',
        'Automated quantity takeoff and material verification',
      ],
    },
    {
      icon: Cpu,
      index: '02',
      title: 'Virtual Design & Construction (VDC)',
      description:
        'Linking 3D spatial models directly to 4D project schedules and 5D cost forecasting for clear visibility into logistics, sequencing, and crane radius clearances.',
      bullets: [
        'Time-sequenced 4D site logistics simulations',
        'Dynamic 5D cost variance monitoring',
        'Prefabrication and modular assembly workflows',
      ],
    },
    {
      icon: Compass,
      index: '03',
      title: 'Drone Surveying & Photogrammetry',
      description:
        'Capturing millimeter-accurate high-resolution aerial topography, stockpile volume calculations, and weekly site verification across active sites.',
      bullets: [
        'High-density point cloud elevation meshes',
        'Volumetric cut-and-fill verification',
        'Orthomosaic mapping for site safety audits',
      ],
    },
    {
      icon: Eye,
      index: '04',
      title: 'VR & Immersive Stakeholder Reviews',
      description:
        'Empowering owners, hotel operators, and architectural clients to walkthrough interior finishes and sightlines in 1:1 scale virtual environments.',
      bullets: [
        'Full-scale spatial clearance validation',
        'Material finish and daylighting simulation',
        'Early design freeze reducing change orders',
      ],
    },
    {
      icon: Database,
      index: '05',
      title: 'Digital Handover & Asset Management',
      description:
        'Delivering operational digital twins embedded with equipment warranties, maintenance intervals, and electrical schematics for facility owners.',
      bullets: [
        'COBie-compliant facility management exports',
        'As-built laser scanning verification',
        'Lifecycle maintenance scheduling links',
      ],
    },
    {
      icon: ShieldCheck,
      index: '06',
      title: 'Field Safety & Quality Control Tech',
      description:
        'Tablet-based cloud reporting uniting field engineers and project managers in real time, guaranteeing zero-defect punch list workflows.',
      bullets: [
        'Automated subcontractor daily logs',
        'Geotagged non-conformance tracking',
        'Live weather & safety hazard alerts',
      ],
    },
  ];

  return (
    <>
      <SeoHead />

      {/* Hero */}
      <section className="bg-[#0B0B0C] text-white">
        <div className="mx-auto max-w-[1380px] px-6 py-16 lg:px-12 lg:py-24">
          <RevealBlock>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">INNOVATION AT JOOPMAN</p>
            <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
              Where Precision Digital Delivery Meets Physical Craft.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-lg">
              At JOOPMAN, innovation is not novelty—it is the disciplined application of digital modeling,
              aerial intelligence, and field data to de-risk complex construction, accelerate timelines, and
              protect capital.
            </p>
          </RevealBlock>
        </div>
        <ParallaxFrame mode="hero" maxOffset={32}>
          <BusinessCardSlideshow
            slides={INNOVATION_HERO_SLIDES}
            fallbackVisualKey="engineering_support_structural"
            fallbackAlt="Engineering team reviewing a 3D BIM model across two screens"
            divisionTitle="Innovation at JOOPMAN"
            aspectClassName="aspect-[21/9] max-h-[500px] w-full"
            sizes="100vw"
            imageWidths={[960, 1920]}
            imageQuality={85}
            overlayContainerClassName="mx-auto flex w-full max-w-[1380px] items-end justify-between gap-3 px-6 pb-4 lg:px-12"
          />
        </ParallaxFrame>
      </section>

      {/* Strategic Vision */}
      <section className="relative isolate overflow-hidden border-b border-neutral-200 bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={15} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-5">
              <span className="text-xs font-semibold tracking-[0.18em] text-neutral-500">DIGITAL PHILOSOPHY</span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                Resolving Conflicts Before They Reach the Field
              </h2>
            </RevealBlock>
            <RevealBlock delay={0.1} className="space-y-6 text-base leading-relaxed text-neutral-700 lg:col-span-7">
              <p>
                Modern capital projects leave no room for guesswork. By unifying design consultants, trade
                contractors, and engineering teams inside a single coordinated data environment, JOOPMAN
                ensures that structural clashes, ceiling height constraints, and MEP intersections are solved
                on high-resolution displays—not in the slab with core drills.
              </p>
              <p>
                Whether supporting hospitality projects in the United States or custom homes and
                design-and-build construction in Nigeria, our digital workflows give owners clear
                visibility over milestones, budgets, and constructability.
              </p>
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Six Pillars Grid */}
      <section className="relative isolate overflow-hidden bg-neutral-50 py-16 lg:py-24">
        <TopoBackgroundLayer surface="beige" delaySeconds={44} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="border-b border-neutral-200 pb-8">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">CAPABILITIES</span>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
              Core Technological Pillars
            </h2>
          </RevealBlock>

          <StaggerGrid className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <StaggerItem key={pillar.title} className="flex">
                  <div className="jm-card flex w-full flex-col justify-between border border-neutral-200 bg-white p-8 transition-colors duration-200 hover:border-neutral-900">
                    <div>
                      <div className="flex items-center justify-start">
                        <Icon className="h-6 w-6 text-[#FFC400]" strokeWidth={1.5} />
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-neutral-900">
                        {pillar.title}
                      </h3>
                      <p className="mt-4 text-sm leading-relaxed text-neutral-600">{pillar.description}</p>
                      <ul className="mt-6 space-y-2 border-t border-neutral-100 pt-4 text-xs text-neutral-600">
                        {pillar.bullets.map((b, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="mt-1 h-1 w-1 shrink-0 bg-[#FFC400]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Drone & Surveying Feature Block */}
      <section className="relative isolate overflow-hidden bg-white py-16 lg:py-24">
        <TopoBackgroundLayer surface="white" delaySeconds={73} />
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <RevealBlock className="lg:col-span-6">
              <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">AERIAL SURVEYING</span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                Survey-Grade Aerial Topography for Site Accuracy
              </h2>
              <p className="mt-6 text-base leading-relaxed text-neutral-700">
                Across building plots and commercial expansions, traditional ground survey teams
                often require weeks to chart complex topography. JOOPMAN deploys autonomous
                photogrammetric drone sweeps paired with ground control points (GCPs) to generate
                millimeter-accurate 3D elevation meshes within 48 hours.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-neutral-200 pt-6">
                <div>
                  <div className="font-display text-3xl font-semibold text-neutral-900">48h</div>
                  <div className="mt-1 text-xs text-neutral-500">Site-Wide Mesh Generation Turnaround</div>
                </div>
                <div>
                  <div className="font-display text-3xl font-semibold text-[#FFC400]">&lt;15mm</div>
                  <div className="mt-1 text-xs text-neutral-500">Ground Control Precision Accuracy</div>
                </div>
              </div>
            </RevealBlock>
            <RevealBlock delay={0.1} className="lg:col-span-6">
              <BusinessCardSlideshow
                slides={DIGITAL_DELIVERY_SLIDES}
                fallbackVisualKey="clean_bim_drone_site"
                fallbackAlt="Aerial drone photogrammetry and topographical site survey mesh"
                divisionTitle="Aerial Surveying"
                aspectClassName="aspect-[4/3] w-full"
                sizes="(max-width: 1024px) 100vw, 50vw"
                imageWidths={[800, 1600]}
                imageQuality={85}
              />
            </RevealBlock>
          </div>
        </div>
      </section>

      {/* Related Divisions Callout */}
      <section className="bg-neutral-900 py-16 text-white lg:py-20">
        <div className="mx-auto max-w-[1380px] px-6 lg:px-12">
          <RevealBlock className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold tracking-[0.18em] text-[#FFC400]">EXPERIENCE DIGITAL DELIVERY</span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                Ready to Integrate VDC on Your Next Capital Project?
              </h2>
            </div>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/businesses/virtual-design-and-construction"
                className="jm-btn inline-flex items-center gap-2 border border-white px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-white hover:text-neutral-900"
              >
                <span>VDC Division</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="jm-btn inline-flex items-center gap-2 bg-[#E05206] px-6 py-3.5 text-xs font-semibold tracking-wider text-white uppercase transition-colors hover:bg-[#C24504]"
              >
                <span>Consult Our Team</span>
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
