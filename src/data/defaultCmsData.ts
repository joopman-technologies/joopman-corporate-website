import { CmsData } from '../types/cms';

export const DEFAULT_CMS_DATA: CmsData = {
  hero: {
    headline: 'ENGINEERING CIVILIZATIONS FOR GENERATIONS.',
    introduction:
      'JOOPMAN brings together construction, architecture, project delivery and digital innovation to create enduring places and infrastructure.',
    primaryCtaLabel: 'EXPLORE OUR WORK',
    primaryCtaHref: '/projects',
    secondaryCtaLabel: 'DISCOVER JOOPMAN',
    secondaryCtaHref: '/about',
    visualKey: 'hero_architecture_build',
    visualAlt: 'Contemporary architectural glass and structural concrete building nearing completion at golden hour',
    videoUrl: '/assets/aistudio/Timeline_1_871d58b3.mp4',
    videoPoster: '/assets/aistudio/timeline_poster.jpg',
  },
  projectCategories: {
    countries: ['United States', 'Nigeria', 'South Africa'],
    sectors: [
      'Hospitality',
      'Residential & Master Planning',
      'Civic & Assembly',
      'Higher Education & Institutional',
      'Public Realm & Landscape',
      'Commercial & Dining',
    ],
    businesses: [
      'Construction',
      'Architecture and Design',
      'Project and Construction Management',
      'Engineering Support',
      'Sustainability and Green Building',
      'BIM and Virtual Design and Construction',
      'Drone Surveying and Mapping',
    ],
  },
  projects: [
    {
      id: 'proj-even-hotel-miami',
      slug: 'even-hotel-miami-airport',
      title: 'EVEN Hotel Miami Airport',
      location: 'Miami, Florida, United States',
      country: 'United States',
      sector: 'Hospitality',
      businessDivision: 'Project and Construction Management',
      businessSlug: 'project-and-construction-management',
      joopmanRole: 'Project Delivery & Construction Coordination [Editable Placeholder]',
      completionYear: '',
      isFeatured: true,
      shortDescription:
        'Contemporary airport-corridor hospitality development prioritized for guest wellness, acoustic comfort, and coordinated multi-trade delivery in Miami, Florida.',
      overview: [
        'Situated along the Miami International Airport hospitality corridor, EVEN Hotel Miami Airport reflects disciplined commercial coordination across guestroom floors, public wellness zones, and active site logistics.',
        'JOOPMAN’s portfolio involvement underscores technical schedule oversight, quality control across interior and envelope trades, and alignment with modern hospitality performance standards.',
      ],
      scopeAndCapabilities: [
        'Hospitality construction coordination and trade sequencing',
        'Building envelope and acoustic comfort detailing oversight',
        'MEP systems integration and commissioning support',
        'Quality assurance and field progress documentation',
      ],
      placeholderNotice:
        'Representative architectural visualization shown. Client name, contract value, and exact completion year are maintained as editable CMS fields pending verified archival release.',
      visualKey: '/assets/aistudio/2048x1365__3__1e1f4ec0.jpg',
      visualAlt: 'Daytime exterior three-quarter view of the completed EVEN Hotel Miami Airport building and entrance canopy under clear blue sky',
      gallery: [
        {
          id: 'even-photo-1',
          visualKey: '/assets/aistudio/2048x1365__3__1e1f4ec0.jpg',
          alt: 'Daytime exterior three-quarter view of the completed EVEN Hotel Miami Airport building and entrance canopy under clear blue sky',
          caption: 'Clean geometric massing and high-performance glazed envelope designed for acoustic mitigation near MIA airport.',
          isCover: true,
        },
        {
          id: 'even-photo-2',
          visualKey: '/assets/aistudio/MIANW_5997854353_S_912608d7.jpg',
          alt: 'Vertical exterior facade of EVEN Hotel Miami Airport with airport shuttle bus and palm trees',
          caption: 'Ground-level arrival court showcasing the branded airport shuttle transit and tropical perimeter landscaping.',
        },
        {
          id: 'even-photo-3',
          visualKey: '/assets/aistudio/MIANW_7594426710_S_c9091a58.jpg',
          alt: 'Close-up architectural view of EVEN Hotel upper facade and distinctive illuminated rooftop signage',
          caption: 'Architectural envelope detail with precision cladding and prominent corporate signage.',
        },
        {
          id: 'even-photo-4',
          visualKey: '/assets/aistudio/2048x1365__1__ab7295ec.jpg',
          alt: 'Front entrance porte-cochere with geometric canopy and EVEN Hotel Miami Airport marquee',
          caption: 'Vehicular arrival court and cantilevered entrance canopy providing sheltered guest drop-off.',
        },
        {
          id: 'even-photo-5',
          visualKey: '/assets/aistudio/2048x1366_fa7774b1.jpg',
          alt: 'Low-angle architectural perspective looking up at EVEN Hotel exterior fenestration',
          caption: 'Upward architectural perspective demonstrating curtain wall fenestration and sun shading coordination.',
        },
        {
          id: 'even-photo-6',
          visualKey: '/assets/aistudio/2048x1365__5__0a64e9a0.jpg',
          alt: 'Full panorama of the outdoor swimming pool, paved sundeck, and lush tropical landscaping',
          caption: 'Resort-style pool amenities engineered with slip-resistant paver surfacing and tropical foliage.',
        },
        {
          id: 'even-photo-7',
          visualKey: '/assets/aistudio/2048x1365__4__0ebc7adc.jpg',
          alt: 'Elevated perspective of the hotel roadway entrance and front boundary',
          caption: 'Site access infrastructure and boundary integration along the active Miami transit corridor.',
        },
        {
          id: 'even-photo-8',
          visualKey: '/assets/aistudio/MIANW_5997923783_S_dfcb354d.jpg',
          alt: 'Main guest lobby glass entrance with illuminated interior and modern architectural vestibule',
          caption: 'Glazed pedestrian entryway and illuminated vestibule welcoming guests to wellness-focused hospitality.',
        },
        {
          id: 'even-photo-9',
          visualKey: '/assets/aistudio/MIANW_5997860217_S_9a52d131.jpg',
          alt: 'EVEN Hotel wellness guestroom interior featuring in-room stationary exercise bike and workstation',
          caption: 'Signature guest suite interior incorporating private fitness equipment, acoustic isolation, and natural daylighting.',
        },
        {
          id: 'even-photo-10',
          visualKey: '/assets/aistudio/MIANW_7594426605_S_ede7428e.jpg',
          alt: 'Full exterior street view of EVEN Hotel Miami Airport building structure and driveway',
          caption: 'Full elevation displaying unified multi-trade exterior finishes and structured parking circulation.',
        },
        {
          id: 'even-photo-11',
          visualKey: '/assets/aistudio/MIANW_5997865064_S_e7af7694.jpg',
          alt: 'Framed perspective of the hotel building facade through lush green trees and shuttle transport',
          caption: 'Biophilic site integration framing modern hospitality architecture through preserved canopy trees.',
        },
        {
          id: 'even-photo-12',
          visualKey: '/assets/aistudio/MIANW_5939031535_S_227eae67.jpg',
          alt: 'Spacious corporate conference and event hall with modular seating and integrated AV systems',
          caption: 'Multi-functional conference facility featuring high-spec acoustic ceilings and configurable meeting layouts.',
        },
        {
          id: 'even-photo-13',
          visualKey: '/assets/aistudio/2048x1365__2__5fb9d83a.jpg',
          alt: 'Outdoor swimming pool featuring ADA-compliant accessibility lift and loungers',
          caption: 'Inclusive hospitality amenities with ADA-compliant pool access lift and sun deck.',
        },
        {
          id: 'even-photo-14',
          visualKey: '/assets/aistudio/MIANW_5939038762_S_30bc1585.jpg',
          alt: 'Executive boardroom with conference table and floor-to-ceiling windows overlooking tropical grounds',
          caption: 'Executive meeting room optimized with natural daylight, ergonomic seating, and exterior garden vistas.',
        },
        {
          id: 'even-photo-15',
          visualKey: '/assets/aistudio/MIANW_5939045851_S_5f375214.jpg',
          alt: 'Banquet ballroom set up for corporate keynote with presentation stage and audiovisual screen',
          caption: 'Grand ballroom configured for keynote presentations and corporate seminars.',
        },
        {
          id: 'even-photo-16',
          visualKey: '/assets/aistudio/2048x1365_d44802fb.jpg',
          alt: 'Aerial view of EVEN Hotel lakeside pool deck, dock, and surrounding tropical waterways',
          caption: 'Aerial drone perspective capturing the waterfront pool pavilion and serene lakeside setting.',
        },
        {
          id: 'even-photo-17',
          visualKey: '/assets/aistudio/cf6e20656da486716f583083274438a6_3f0644ab.jpg',
          alt: 'Pre-construction rendering of EVEN Hotel Miami Airport outdoor pool deck and multi-story facade',
          caption: 'Pre-construction rendering of the outdoor pool deck, cabanas, and multi-story hotel facade.',
          isPreConstructionRender: true,
        },
        {
          id: 'even-photo-18',
          visualKey: '/assets/aistudio/6fc06fa83d0055e012c2ba193013539b_cf86bac1.jpg',
          alt: 'Pre-construction aerial rendering of EVEN Hotel Miami Airport waterfront property and sun deck',
          caption: 'Pre-construction rendering of the waterfront campus setting, pool terrace, and lakeside perimeter.',
          isPreConstructionRender: true,
        },
      ],
    },
  ],
  businesses: [
    {
      id: 'biz-construction',
      slug: 'construction',
      indexNumber: '01',
      title: 'Construction',
      shortTitle: 'Construction',
      summary:
        'Disciplined civil and building construction across commercial, hospitality, institutional, civic, and residential developments.',
      visualKey:
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=85',
      visualAlt: 'Tower cranes and reinforced concrete framing on an active commercial construction site',
      overview: [
        'JOOPMAN delivers building and civil construction grounded in rigorous field planning, trade coordination, safety stewardship, and durable workmanship.',
        'Drawing on family-enterprise construction roots dating back to 1979 and the unified JOOPMAN brand relaunched in 2018, our construction teams execute projects across diverse site, climate, and logistical environments across the United States and Nigeria.',
      ],
      coreCapabilities: [
        'General contracting and turnkey building execution',
        'Reinforced concrete, structural steel, and envelope construction',
        'Site earthworks, internal roadways, and storm-water infrastructure',
        'Interior fit-out, refurbishment, and commercial modernization',
        'Field safety management and staged quality inspections',
      ],
      relatedProjectSlugs: [
        'even-hotel-miami-airport',
      ],
    },
    {
      id: 'biz-architecture',
      slug: 'architecture-and-design',
      indexNumber: '02',
      title: 'Architecture and Design',
      shortTitle: 'Architecture & Design',
      summary:
        'Contextual, enduring architecture and interior spatial design shaped around human experience, climate intelligence, and constructability.',
      visualKey:
        'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1920&q=85',
      visualAlt: 'Contemporary architectural facade with crisp geometric lines and glazed elevations',
      overview: [
        'JOOPMAN’s Architecture and Design practice approaches every brief by balancing spatial clarity, cultural and environmental context, and practical buildability.',
        'Because our architects collaborate closely with project managers, engineers, and builders from concept stage onward, design intent translates faithfully into physical reality without avoidable redesign.',
      ],
      coreCapabilities: [
        'Architectural concept, schematic, and detailed design development',
        'Master planning and residential community layout design',
        'Institutional, civic, hospitality, and commercial building design',
        'Interior architecture, space planning, and material specification',
        'Climate-responsive facade geometry and passive shading design',
      ],
      relatedProjectSlugs: [
        'even-hotel-miami-airport',
      ],
    },
    {
      id: 'biz-project-management',
      slug: 'project-and-construction-management',
      indexNumber: '03',
      title: 'Project and Construction Management',
      shortTitle: 'Project Management',
      summary:
        'Structured owner representation, schedule governance, cost visibility, and multi-trade delivery leadership from pre-construction to handover.',
      visualKey:
        'https://images.unsplash.com/photo-1742112125567-3e8967bad60f?auto=format&fit=crop&w=1920&q=85',
      visualAlt: 'Project and construction management team reviewing plans and schedules on site',
      overview: [
        'Complex capital projects demand transparent governance, disciplined risk management, and proactive coordination across owners, consultants, suppliers, and trade contractors.',
        'JOOPMAN provides structured Project and Construction Management services focused on constructability reviews, realistic scheduling, procurement tracking, and accountable field execution.',
      ],
      coreCapabilities: [
        'Pre-construction planning, phasing, and constructability review',
        'Master schedule development and critical-path monitoring',
        'Procurement coordination, cost tracking, and change control',
        'Multi-trade site logistics and quality assurance oversight',
        'Closeout documentation, testing, and operational handover',
      ],
      relatedProjectSlugs: [
        'even-hotel-miami-airport',
      ],
    },
    {
      id: 'biz-engineering-support',
      slug: 'engineering-support',
      indexNumber: '04',
      title: 'Engineering Support',
      shortTitle: 'Engineering Support',
      summary:
        'Coordinated civil, structural, and building-systems technical support bridging design documentation and field execution.',
      visualKey:
        'https://images.unsplash.com/photo-1527335988388-b40ee248d80c?auto=format&fit=crop&w=1920&q=85',
      visualAlt: 'Technical engineering review of structural plans and site specifications',
      overview: [
        'Sound engineering coordination underpins structural integrity, site resilience, and lifecycle reliability across every building type.',
        'JOOPMAN’s Engineering Support services align civil site requirements, structural framing details, and mechanical-electrical-plumbing interfaces so field teams build from clear, coordinated technical information.',
      ],
      coreCapabilities: [
        'Civil site grading, drainage, and infrastructure coordination',
        'Structural framing review and shop-drawing coordination',
        'MEP spatial routing and multidisciplinary clash resolution',
        'Technical field engineering and constructability problem-solving',
        'Material testing coordination and structural quality verification',
      ],
      relatedProjectSlugs: [
        'even-hotel-miami-airport',
      ],
    },
    {
      id: 'biz-building-products',
      slug: 'building-products',
      indexNumber: '05',
      title: 'Building Products',
      shortTitle: 'Building Products',
      summary:
        'Concrete block production in Nigeria, supplying our own sites and local builders. Our block factory has just opened.',
      visualKey:
        'https://images.pexels.com/photos/18699604/pexels-photo-18699604.jpeg?auto=compress&cs=tinysrgb&w=1920',
      visualAlt: 'Forklift moving pallets of blocks to a delivery truck',
      overview: [
        'JOOPMAN produces concrete blocks in Nigeria, supplying both our own construction sites and local builders from our newly opened block factory.',
        'Operations are tracked through JOOPR, connecting raw material intake, batch production, yard inventory, and site dispatch under consistent quality standards.',
      ],
      coreCapabilities: [
        'Concrete masonry block production for walls, foundations, and site works',
        'Supply to JOOPMAN project sites and external local builders',
        'Standard and custom masonry units across core construction profiles',
        'Factory production and dispatch tracked on JOOPR',
      ],
      relatedProjectSlugs: [],
    },
    {
      id: 'biz-sustainability',
      slug: 'sustainability-and-green-building',
      indexNumber: '06',
      title: 'Sustainability and Green Building',
      shortTitle: 'Sustainability',
      summary:
        'Energy-conscious planning, biophilic spatial strategies, LEED-aligned advisory support, and durable low-waste construction practices.',
      visualKey:
        'https://images.unsplash.com/photo-1764685347328-053230ef90c3?auto=format&fit=crop&w=1920&q=85',
      visualAlt: 'Mid-rise building with timber-clad balconies and planting',
      overview: [
        'High-performing buildings conserve operational energy, respect local ecosystems, and create healthier indoor and outdoor environments for the people who use them every day.',
        'JOOPMAN integrates passive solar orientation, daylight harvesting, responsible material selection, biophilic design principles, and LEED-related coordination into architectural and construction workflows.',
      ],
      coreCapabilities: [
        'Passive climate-responsive orientation and envelope shading',
        'Energy-conscious building planning and daylight optimization',
        'LEED-related project coordination and documentation support',
        'Biophilic architecture and public-realm landscape integration',
        'Construction waste reduction and durable lifecycle material selection',
      ],
      relatedProjectSlugs: [
        'even-hotel-miami-airport',
      ],
    },
    {
      id: 'biz-bim-vdc',
      slug: 'bim-and-vdc',
      indexNumber: '07',
      title: 'BIM and Virtual Design and Construction',
      shortTitle: 'BIM & VDC',
      summary:
        'Digital 3D coordination, clash detection, immersive visualization, and model-based construction planning before work begins on site.',
      visualKey:
        'https://images.unsplash.com/photo-1618385455730-2571c38966b7?auto=format&fit=crop&w=1920&q=85',
      visualAlt:
        'Digital 3D Building Information Modeling and architectural coordination workstation',
      slideshowImages: [
        '/assets/aistudio/082977c5efa30dd2864b95b98fd2ec9b_d71d3b0f.jpg',
        '/assets/aistudio/cac6b9e13f57c5fd04e3f7ec68020e15_5fa0efe8.jpg',
        '/assets/aistudio/e1712730ef81729bd95991a31127956e_d0e8ba12.jpg',
      ],
      overview: [
        'Building Information Modeling (BIM) and Virtual Design and Construction (VDC) allow project stakeholders to rehearse complex construction sequences digitally before committing materials and labor in the field.',
        'JOOPMAN utilizes coordinated digital models, 3D visualization, and virtual/augmented reality walkthroughs to resolve spatial conflicts early, clarify design intent, and improve schedule predictability.',
      ],
      coreCapabilities: [
        '3D Building Information Modeling across architectural and structural scopes',
        'Multidisciplinary clash detection and digital coordination',
        '4D construction sequencing and site-logistics visualization',
        'Architectural visualization plus VR and AR stakeholder reviews',
        'As-built digital documentation for long-term facility stewardship',
      ],
      relatedProjectSlugs: [
        'even-hotel-miami-airport',
      ],
    },
    {
      id: 'biz-drone-surveying',
      slug: 'drone-surveying-and-mapping',
      indexNumber: '08',
      title: 'Drone Surveying and Mapping',
      shortTitle: 'Drone Surveying',
      summary:
        'Aerial photogrammetry, topographic site mapping, earthwork progress tracking, and high-resolution visual inspection.',
      visualKey:
        'https://images.unsplash.com/photo-1723107638733-16ef49e5d4de?auto=format&fit=crop&w=1600&q=85',
      visualAlt: 'Aerial drone view of a construction site with a tower crane',
      slideshowImages: [
        'https://images.unsplash.com/photo-1723107638733-16ef49e5d4de?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1547044283-81919b74c110?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1517089152318-42ec560349c0?auto=format&fit=crop&w=1600&q=85',
      ],
      overview: [
        'Accurate site intelligence is essential across building plots, infrastructure corridors, and multi-story structures.',
        'JOOPMAN deploys drone surveying and aerial mapping workflows to capture current site topography, document construction milestones, inspect hard-to-reach elevations safely, and keep remote project stakeholders informed.',
      ],
      coreCapabilities: [
        'Aerial photogrammetry and orthomosaic site mapping',
        'Topographic terrain capture for site layout and civil planning',
        'Periodic aerial construction progress documentation',
        'Safe elevated facade, roof, and structural visual inspection',
        'Integration of aerial site captures with BIM and project reporting',
      ],
      relatedProjectSlugs: [
        'even-hotel-miami-airport',
      ],
    },
    {
      id: 'biz-cei',
      slug: 'construction-engineering-inspection',
      indexNumber: '09',
      title: 'Construction Engineering & Inspection (CEI)',
      shortTitle: 'CEI',
      summary:
        'Professional construction engineering and inspection services supporting quality, safety and compliance throughout every stage of construction.',
      visualKey:
        'https://images.unsplash.com/photo-1768677903496-becc4be07258?auto=format&fit=crop&w=1920&q=85',
      visualAlt: 'Construction engineering inspector verifying structural quality and jobsite compliance',
      overview: [
        'JOOPMAN provides professional Construction Engineering & Inspection (CEI) services designed to safeguard quality, verify project compliance, and uphold jobsite safety throughout every phase of the construction lifecycle.',
        'Our technical inspection discipline bridges engineering design intent and field reality—delivering independent observation, rigorous material verification, and structured documentation from groundbreaking through final punch-list resolution.',
      ],
      coreCapabilities: [
        'Structural Inspection',
        'Residential and Commercial Inspection',
        'Bridge and Roadway Inspection',
        'Intelligent Transportation Systems (ITS) Inspection',
      ],
      relatedProjectSlugs: [
        'even-hotel-miami-airport',
      ],
    },
  ],
  platforms: [
    {
      id: 'platform-joopr',
      name: 'JOOPR',
      category: 'ERP & CRM',
      url: 'https://joopr.io',
      description: 'ERP and CRM platform for factory operations and customer management.',
      logoText: 'joopr.',
      logoStyle: 'joopr',
      logoImage: '/assets/brands/joopr-logo-dark.png',
      logoImageDark: '/assets/brands/joopr-logo-white.png',
    },
    {
      id: 'platform-ceinspector',
      name: 'CEinspector',
      category: 'Inspection Management',
      url: 'https://ceinspector.app',
      description: 'Built by inspectors, for inspectors.',
      logoText: 'CEinspector',
      logoStyle: 'ceinspector',
      logoImage: '/assets/brands/ceinspector-logo-horizontal.png',
      logoImageDark: '/assets/brands/ceinspector-logo-horizontal-white.png',
      logoIcon: '/assets/brands/ceinspector-icon-512.png',
    },
  ],
  authors: [
    {
      id: 'author-editorial',
      name: 'JOOPMAN Editorial Desk',
      role: 'Corporate Communications [Editable Author Profile]',
    },
    {
      id: 'author-digital',
      name: 'JOOPMAN Digital Delivery Practice',
      role: 'BIM, VDC & Aerial Mapping [Editable Author Profile]',
    },
    {
      id: 'author-sustainability',
      name: 'JOOPMAN Design & Sustainability Practice',
      role: 'Architecture & Green Building [Editable Author Profile]',
    },
  ],
  journal: [
    {
      id: 'jour-heritage-relaunch',
      slug: 'from-1979-family-enterprise-heritage-to-unified-joopman-identity',
      title: 'From 1979 Family-Enterprise Heritage to the Unified JOOPMAN Identity',
      category: 'Company News',
      publicationDate: 'October 2026',
      authorId: 'author-editorial',
      summary:
        'How generational construction roots established in 1979 informed the 2018 JOOPMAN brand relaunch across the United States and Nigeria, alongside real estate brokerage and development sales in South Africa.',
      isTemporaryPlaceholder: true,
      visualKey:
        'https://images.unsplash.com/photo-1703829342893-f34ce475b7dd?auto=format&fit=crop&w=1920&q=85',
      visualAlt: 'Lagos Island skyline across the lagoon',
      bodyParagraphs: [
        'Enduring construction enterprises are built on generational discipline. For JOOPMAN, that foundation traces back to a family-business heritage beginning in 1979—a multi-decade commitment to practical craftsmanship, site accountability, and community trust.',
        'In 2018, that operational lineage entered a new chapter with the relaunch of the unified JOOPMAN brand. Rather than treating architecture, construction management, engineering support, and digital delivery as disconnected silos, JOOPMAN organized around a multidisciplinary model suited for modern capital projects.',
        'Today, JOOPMAN pairs foundational field experience with Building Information Modeling, drone site intelligence, and climate-conscious design across the United States and Nigeria, while supporting real estate brokerage and development sales in South Africa.',
      ],
      pullQuote:
        'Our family-enterprise roots since 1979 taught us that durability begins in the field; the 2018 JOOPMAN relaunch connected that craftsmanship with modern international project delivery.',
      supportingVisualKey:
        'https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1920&q=85',
      supportingVisualAlt: 'Contemporary architectural facade with crisp geometric lines and glazed elevations',
      supportingVisualCaption:
        'Temporary Editorial Entry — Manageable in JOOPMAN CMS. Architectural form grounded in structural clarity.',
    },
    {
      id: 'jour-bim-drone-coordination',
      slug: 'integrating-bim-vdc-and-aerial-mapping-in-field-delivery',
      title: 'Integrating BIM, VDC, and Drone Mapping Across Active Construction Sites',
      category: 'Innovation',
      publicationDate: 'September 2026',
      authorId: 'author-digital',
      summary:
        'Connecting 3D digital coordination models with aerial drone photogrammetry to reduce field ambiguity and improve stakeholder visibility.',
      isTemporaryPlaceholder: true,
      visualKey:
        'https://images.unsplash.com/photo-1723107638733-16ef49e5d4de?auto=format&fit=crop&w=1600&q=85',
      visualAlt: 'Aerial drone view of a construction site with a tower crane',
      slideshowImages: [
        'https://images.unsplash.com/photo-1723107638733-16ef49e5d4de?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1547044283-81919b74c110?auto=format&fit=crop&w=1600&q=85',
        'https://images.unsplash.com/photo-1517089152318-42ec560349c0?auto=format&fit=crop&w=1600&q=85',
      ],
      bodyParagraphs: [
        'Unforeseen spatial conflicts between structural framing, architectural enclosures, and mechanical routing remain one of the primary causes of avoidable rework on construction sites. Virtual Design and Construction addresses those conflicts in a digital environment before fabrication and installation begin.',
        'When paired with scheduled drone surveying and orthomosaic mapping, digital coordination extends beyond pre-construction into active site execution. Aerial captures verify earthwork corridors, staging layouts, and structural progress while keeping field personnel clear of elevated inspection hazards.',
        'For clients coordinating projects across regions—whether monitoring residential construction in Nigeria or commercial hospitality scopes in the United States—model-aligned visual documentation provides transparent, verifiable progress reporting.',
      ],
      pullQuote:
        'Digital coordination succeeds when models serve the field—clarifying geometry, sequencing trades, and giving project teams shared visual certainty.',
      supportingVisualKey:
        'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1920&q=85',
      supportingVisualAlt: 'Tower cranes and reinforced concrete framing on an active commercial construction site',
      supportingVisualCaption:
        'Temporary Editorial Entry — Manageable in JOOPMAN CMS. Coordinated envelope and structural interface.',
    },
    {
      id: 'jour-climate-responsive-architecture',
      slug: 'climate-responsive-envelopes-and-biophilic-design-principles',
      title: 'Climate-Responsive Envelopes and Biophilic Principles for Long-Term Building Performance',
      category: 'Sustainability',
      publicationDate: 'August 2026',
      authorId: 'author-sustainability',
      summary:
        'Designing durable buildings that temper solar gain, invite natural daylight, reduce material waste, and connect occupants with landscape.',
      isTemporaryPlaceholder: true,
      visualKey:
        'https://images.unsplash.com/photo-1759671953272-a4719ca32266?auto=format&fit=crop&w=1920&q=85',
      visualAlt: 'Modern building with balconies filled with planting',
      bodyParagraphs: [
        'Sustainable building performance begins well before mechanical equipment is selected. Building orientation, deep overhangs, vertical shading fins, and natural ventilation pathways substantially moderate cooling loads while improving indoor visual comfort.',
        'Across hospitality, institutional, and residential environments, biophilic design further strengthens the relationship between architecture and human wellbeing—integrating planted courtyards, daylight-harvesting apertures, and tactile, responsibly sourced materials.',
        'By combining LEED-aligned design coordination with waste-conscious field procurement and durable envelope detailing, JOOPMAN focuses on practical, long-term lifecycle value.',
      ],
      pullQuote:
        'The most responsible building is one designed for its climate, constructed without wasteful rework, and detailed to endure across decades of service.',
      supportingVisualKey:
        'https://images.unsplash.com/photo-1779558098565-ca9cfcebca36?auto=format&fit=crop&w=1920&q=85',
      supportingVisualAlt: 'Sustainable green building facade integrating planted greenery and passive shading',
      supportingVisualCaption:
        'Temporary Editorial Entry — Manageable in JOOPMAN CMS. Shaded canopy and landscape integration.',
    },
    {
      id: 'jour-master-planned-communities',
      slug: 'delivering-resilient-infrastructure-for-growing-residential-corridors',
      title: 'Delivering Resilient Foundations for Growing Residential Neighbourhoods',
      category: 'Industry Insights',
      publicationDate: 'July 2026',
      authorId: 'author-editorial',
      summary:
        'Why coordinated drainage, site engineering, and architectural clarity matter in residential construction.',
      isTemporaryPlaceholder: true,
      visualKey:
        'https://images.unsplash.com/photo-1551038247-3d9af20df552?auto=format&fit=crop&w=1920&q=85',
      visualAlt: 'Modern white and grey residential building with orange window accents',
      bodyParagraphs: [
        'Growing residential neighborhoods depend on how site drainage, access paving, utility routing, and building layouts work together as a practical system.',
        'When architectural design, engineering support, and field construction operate together early, homes achieve cleaner streetscapes, reliable storm-water management, and consistent structural quality.',
        'JOOPMAN applies this integrated perspective across custom homes and residential design-and-build projects, prioritizing enduring value for homeowners.',
      ],
      pullQuote:
        'Great neighborhoods endure when civil infrastructure below grade receives the same design rigor as the architecture above it.',
      supportingVisualKey:
        'https://images.unsplash.com/photo-1723107638733-16ef49e5d4de?auto=format&fit=crop&w=1920&q=85',
      supportingVisualAlt: 'Aerial drone view of a construction site with a tower crane',
      supportingVisualCaption:
        'Temporary Editorial Entry — Manageable in JOOPMAN CMS. Integrated site planning and phased execution.',
    },
  ],
  careers: [
    {
      id: 'job-draft-project-architect',
      slug: 'project-architect-draft-placeholder',
      title: '[DRAFT PLACEHOLDER] Project Architect — Commercial & Institutional',
      department: 'Architecture and Design',
      location: 'Lagos / Benin City, Nigeria',
      country: 'Nigeria',
      employmentType: 'Full-Time',
      isDraft: true,
      summary:
        'Draft requisition template stored in CMS and hidden from the public website until verified HR opening approval.',
      responsibilities: [
        'Lead architectural documentation across institutional, civic, and residential briefs',
        'Coordinate 3D BIM models with structural and MEP engineering teams',
        'Conduct site observations to verify conformance with architectural intent',
      ],
      qualifications: [
        'Professional degree in Architecture and relevant studio experience',
        'Proficiency in BIM authoring and architectural visualization workflows',
        'Strong understanding of climate-responsive detailing and building codes',
      ],
    },
    {
      id: 'job-draft-construction-pm',
      slug: 'construction-project-manager-draft-placeholder',
      title: '[DRAFT PLACEHOLDER] Construction Project Manager',
      department: 'Project and Construction Management',
      location: 'United States',
      country: 'United States',
      employmentType: 'Full-Time',
      isDraft: true,
      summary:
        'Draft requisition template stored in CMS and hidden from the public website until verified HR opening approval.',
      responsibilities: [
        'Oversee project schedules, trade coordination, procurement tracking, and owner reporting',
        'Enforce site safety procedures and staged quality control inspections',
        'Collaborate with VDC specialists on pre-construction sequencing',
      ],
      qualifications: [
        'Demonstrated project management experience in commercial or hospitality construction',
        'Strong command of construction scheduling, cost control, and contract administration',
        'Clear written and verbal communication across multidisciplinary teams',
      ],
    },
  ],
  contact: {
    officialLogoUrl: '/assets/aistudio/JOOPMAN_Flat_Transparent_c1cc6a69.svg',
    primaryEmail: 'contact@joopman.co',
    companyStatement:
      'JOOPMAN is an integrated built-environment group. We design, deliver and digitise infrastructure.',
    unitedStates: {
      regionName: 'United States',
      summary:
        'Technology and digital delivery: our software platforms (JOOPR, CEinspector), BIM and digital tools, alongside project delivery and inspection.',
      addressPlaceholder: '[Editable Placeholder — Configure Verified U.S. Office Address in CMS]',
      phonePlaceholder: '[Editable Placeholder — Configure Verified U.S. Telephone in CMS]',
      inquiryEmail: '',
    },
    nigeria: {
      regionName: 'Nigeria',
      summary:
        'Hands-on construction: custom homes, design-and-build and our newly launched concrete block factory.',
      addressPlaceholder: '[Editable Placeholder — Configure Verified Nigeria Office Address in CMS]',
      phonePlaceholder: '[Editable Placeholder — Configure Verified Nigeria Telephone in CMS]',
      inquiryEmail: '',
    },
    southAfrica: {
      regionName: 'South Africa',
      summary:
        'Real estate: helping clients buy and sell homes and investment property through brokerage and development sales.',
      addressPlaceholder: '[Editable Placeholder — Configure Verified South Africa Office Address in CMS]',
      phonePlaceholder: '[Editable Placeholder — Configure Verified South Africa Telephone in CMS]',
      inquiryEmail: '',
      ppraFfcNumber: '',
    },
    socialLinks: [
      {
        platform: 'LINKEDIN',
        url: 'https://www.linkedin.com/company/joopman-africa/',
        isPlaceholder: false,
      },
      {
        platform: 'X',
        url: 'https://x.com/joopman.x',
        isPlaceholder: false,
      },
      {
        platform: 'INSTAGRAM',
        url: 'https://www.instagram.com/joopman.co/',
        isPlaceholder: false,
      },
    ],
  },
  seo: [
    {
      path: '/',
      title: 'JOOPMAN — Engineering the Future of Built Environments',
      description:
        'JOOPMAN — Engineering the Future of Built Environments. An integrated design, infrastructure and technology group operating across the United States, Nigeria and South Africa.',
    },
    {
      path: '/about',
      title: 'About | JOOPMAN',
      description:
        'Explore JOOPMAN’s family-business heritage beginning in 1979, our 2018 brand relaunch, values, safety culture, and presence across the United States, Nigeria and South Africa.',
    },
    {
      path: '/businesses',
      title: 'Businesses & Capabilities | JOOPMAN',
      description:
        'Discover JOOPMAN’s integrated Core, Edge and Ventures divisions spanning construction, architecture, project management, engineering support, CEI, building products, and digital tools.',
    },
    {
      path: '/projects',
      title: 'Projects | JOOPMAN',
      description:
        'Explore JOOPMAN projects and delivery capabilities across the United States, Nigeria and South Africa.',
    },
    {
      path: '/products',
      title: 'Building Products | JOOPMAN',
      description:
        'Concrete block production in Nigeria, supplying our own sites and local builders. Our block factory has just opened.',
    },
    {
      path: '/journal',
      title: 'Journal | JOOPMAN',
      description:
        'Read the latest JOOPMAN editorial perspectives on construction delivery, architectural design, BIM innovation, and sustainable building.',
    },
    {
      path: '/technology',
      title: 'Technology | JOOPMAN',
      description:
        'Digital platforms developed by JOOPMAN to run factories, projects and inspections.',
    },
    {
      path: '/innovation',
      title: 'Innovation & Digital Delivery | JOOPMAN',
      description:
        'See how JOOPMAN applies Building Information Modeling, Virtual Design and Construction, drone mapping, and immersive visualization to modern project delivery.',
    },
    {
      path: '/sustainability',
      title: 'Sustainability | JOOPMAN',
      description:
        'Learn how JOOPMAN approaches climate-responsive architecture, LEED-related coordination, biophilic design, waste reduction, and building durability.',
    },
    {
      path: '/careers',
      title: 'Careers | JOOPMAN',
      description:
        'Explore working at JOOPMAN, our culture of safety and craftsmanship, professional growth, and opportunities across the United States, Nigeria and South Africa.',
    },
    {
      path: '/contact',
      title: 'Contact | JOOPMAN',
      description:
        'Connect with JOOPMAN across the United States, Nigeria and South Africa — one group with the same capabilities in every market.',
    },
  ],
};
