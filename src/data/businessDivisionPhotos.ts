export interface DivisionPhotoSlide {
  id: string;
  src?: string;
  srcSet?: string;
  alt: string;
  caption?: string;
  objectPositionClass?: string;
}

export function getUnsplashUrl(photoId: string, width = 1400, quality = 80): string {
  return `https://images.unsplash.com/photo-${photoId}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

export function getUnsplashSrcSet(
  photoId: string,
  widths: [number, number] = [700, 1400],
  quality = 80
): string {
  const [smallW, largeW] = widths;
  return `${getUnsplashUrl(photoId, smallW, quality)} ${smallW}w, ${getUnsplashUrl(photoId, largeW, quality)} ${largeW}w`;
}

/**
 * Curated free-licence Unsplash photography for JOOPMAN's 9 business divisions.
 * Keyed by both division id and slug for reliable lookup across Home and Businesses pages.
 */
const DIVISION_PHOTOS_BY_SLUG: Record<string, DivisionPhotoSlide[]> = {
  construction: [
    {
      id: 'joopman-site-lift-01',
      src: '/assets/team/joopman-site-lift-01.webp',
      alt: 'JOOPMAN engineer in full safety kit in an aerial lift basket beside bridge pylons, Miami skyline behind',
      caption: 'Working at height, Miami',
      objectPositionClass: 'object-[center_30%]',
    },
    {
      id: '1541888946425-d81bb19240f5',
      alt: 'Tower cranes and reinforced concrete framing on an active commercial construction site',
    },
    {
      id: '1587582423116-ec07293f0395',
      alt: 'Structural steelwork and concrete construction progress on a multi-story building',
    },
    {
      id: '1485083269755-a7b559a4fe5e',
      alt: 'Civil and structural building construction with scaffolding and active site works',
    },
  ],
  'architecture-and-design': [
    {
      id: '1479839672679-a46483c0e7c8',
      alt: 'Contemporary architectural facade with crisp geometric lines and glazed elevations',
    },
    {
      id: '1488972685288-c3fd157d7c7a',
      alt: 'Angular metal facade of a contemporary building',
    },
    {
      id: '1551038247-3d9af20df552',
      alt: 'Modern white and grey residential building with orange window accents',
    },
  ],
  'project-and-construction-management': [
    {
      id: 'joopman-site-lift-02',
      src: '/assets/team/joopman-site-lift-02.webp',
      alt: 'JOOPMAN site engineer in hard hat with JOOPMAN sticker, safety glasses and hi-vis vest on an aerial lift',
      caption: 'Our people on site',
      objectPositionClass: 'object-[center_30%]',
    },
    {
      id: '1742112125567-3e8967bad60f',
      alt: 'Project and construction management team reviewing plans and schedules on site',
    },
    {
      id: '1742112125701-6b684d5bc98f',
      alt: 'Construction manager coordinating site progress and multi-trade execution',
    },
    {
      id: '1591588582259-e675bd2e6088',
      alt: 'Site leadership overseeing project controls, timelines, and delivery milestones',
    },
  ],
  'engineering-support': [
    {
      id: '1508450859948-4e04fabaa4ea',
      alt: 'Structural and civil engineering steel framework and load-bearing infrastructure',
    },
    {
      id: '1527335988388-b40ee248d80c',
      alt: 'Technical engineering review of structural plans and site specifications',
    },
    {
      id: '1762146828422-50a8bd416d3c',
      alt: 'Coordinated building-systems engineering and structural framing support',
    },
  ],
  'building-products': [
    {
      id: 'pexels-18699604',
      src: 'https://images.pexels.com/photos/18699604/pexels-photo-18699604.jpeg?auto=compress&cs=tinysrgb&w=1920',
      srcSet:
        'https://images.pexels.com/photos/18699604/pexels-photo-18699604.jpeg?auto=compress&cs=tinysrgb&w=960 960w, https://images.pexels.com/photos/18699604/pexels-photo-18699604.jpeg?auto=compress&cs=tinysrgb&w=1920 1920w',
      alt: 'Forklift moving pallets of blocks to a delivery truck',
      caption: 'Materials handling',
      objectPositionClass: 'object-[center_55%]',
    },
    {
      id: 'pexels-15360457',
      src: 'https://images.pexels.com/photos/15360457/pexels-photo-15360457.jpeg?auto=compress&cs=tinysrgb&w=1920',
      srcSet:
        'https://images.pexels.com/photos/15360457/pexels-photo-15360457.jpeg?auto=compress&cs=tinysrgb&w=960 960w, https://images.pexels.com/photos/15360457/pexels-photo-15360457.jpeg?auto=compress&cs=tinysrgb&w=1920 1920w',
      alt: 'Pallets of concrete blocks on a production line in a block plant',
      caption: 'Block production',
      objectPositionClass: 'object-[center_60%]',
    },
    {
      id: '1558617867-659c667b6809',
      src: 'https://images.unsplash.com/photo-1558617867-659c667b6809?auto=format&fit=crop&w=1920&q=85',
      srcSet:
        'https://images.unsplash.com/photo-1558617867-659c667b6809?auto=format&fit=crop&w=960&q=85 960w, https://images.unsplash.com/photo-1558617867-659c667b6809?auto=format&fit=crop&w=1920&q=85 1920w',
      alt: 'Rows of steel drums of refined materials',
      caption: 'Refined materials supply',
      objectPositionClass: 'object-center',
    },
  ],
  'sustainability-and-green-building': [
    {
      id: '1779558098565-ca9cfcebca36',
      alt: 'Sustainable green building facade integrating planted greenery and passive shading',
    },
    {
      id: '1759671953272-a4719ca32266',
      alt: 'Energy-conscious architecture with daylight harvesting and biophilic green spaces',
    },
    {
      id: '1764685347328-053230ef90c3',
      alt: 'Mid-rise building with timber-clad balconies and planting',
    },
  ],
  'bim-and-vdc': [
    {
      id: '1618385455730-2571c38966b7',
      alt: 'Digital 3D Building Information Modeling and architectural coordination workstation',
    },
    {
      id: '1581092580497-e0d23cbdf1dc',
      alt: 'Engineers collaborating on Virtual Design and Construction models and digital blueprints',
    },
    {
      id: '1730813379885-755a9997b458',
      alt: '3D digital construction planning, clash coordination, and model-based sequencing',
    },
  ],
  'drone-surveying-and-mapping': [
    {
      id: '1473968512647-3e447244af8f',
      alt: 'Commercial survey drone in flight capturing aerial photogrammetry and site data',
    },
    {
      id: '1786744026397-32dade526eaa',
      alt: 'High-altitude aerial drone perspective for topographic site mapping and earthwork tracking',
    },
    {
      id: '1508444845599-5c89863b1c44',
      alt: 'Unmanned aerial vehicle conducting high-resolution visual inspection over project terrain',
    },
  ],
  'construction-engineering-inspection': [
    {
      id: 'joopman-site-lift-03',
      src: '/assets/team/joopman-site-lift-03.webp',
      alt: 'JOOPMAN inspector in hard hat, safety glasses, hi-vis vest and fall-arrest harness working from an aerial lift beside bridge pylons in Miami',
      caption: 'JOOPMAN CEI team on site, Miami',
      objectPositionClass: 'object-[center_30%]',
    },
    {
      id: '1768677903496-becc4be07258',
      alt: 'Construction engineering inspector verifying structural quality and jobsite compliance',
    },
    {
      id: '1694521787193-9293daeddbaa',
      alt: 'Field engineering and safety inspection of structural framing and civil works',
    },
    {
      id: '1694521787162-5373b598945c',
      alt: 'Aerial view of crews assembling rebar columns on a construction site',
    },
  ],
};

const ID_TO_SLUG: Record<string, string> = {
  'biz-construction': 'construction',
  'biz-architecture': 'architecture-and-design',
  'biz-project-management': 'project-and-construction-management',
  'biz-engineering-support': 'engineering-support',
  'biz-building-products': 'building-products',
  'biz-sustainability': 'sustainability-and-green-building',
  'biz-bim-vdc': 'bim-and-vdc',
  'biz-drone-surveying': 'drone-surveying-and-mapping',
  'biz-cei': 'construction-engineering-inspection',
};

export function getDivisionPhotos(divisionId: string, divisionSlug: string): DivisionPhotoSlide[] {
  return (
    DIVISION_PHOTOS_BY_SLUG[divisionSlug] ||
    DIVISION_PHOTOS_BY_SLUG[ID_TO_SLUG[divisionId]] ||
    []
  );
}

export const SUSTAINABILITY_STEWARDSHIP_SLIDES: DivisionPhotoSlide[] = [
  {
    id: '1758194403765-6791170a6a65',
    alt: 'Building facade with timber screens and cascading planting',
    caption: 'Biophilic design',
  },
  {
    id: '1660330589243-4c640d878052',
    alt: 'Crew installing rooftop solar panels',
    caption: 'On-site renewable energy',
    objectPositionClass: 'object-[center_20%]',
  },
  {
    id: '1589275776107-e193042128bd',
    alt: 'Solar array beside battery energy storage units',
    caption: 'Energy storage',
  },
];

export const DIGITAL_DELIVERY_SLIDES: DivisionPhotoSlide[] = [
  {
    id: '1723107638733-16ef49e5d4de',
    alt: 'Aerial drone view of a construction site with a tower crane',
  },
  {
    id: '1547044283-81919b74c110',
    alt: 'Drone pilot using a controller and tablet with a flight-mapping screen',
  },
  {
    id: '1517089152318-42ec560349c0',
    alt: 'Top-down aerial view of earthmoving trucks on a site',
  },
];

export const HERITAGE_LAGOS_PHOTO: DivisionPhotoSlide = {
  id: 'pexels-38257640',
  src: 'https://images.pexels.com/photos/38257640/pexels-photo-38257640.jpeg?auto=compress&cs=tinysrgb&w=1920',
  srcSet:
    'https://images.pexels.com/photos/38257640/pexels-photo-38257640.jpeg?auto=compress&cs=tinysrgb&w=960 960w, https://images.pexels.com/photos/38257640/pexels-photo-38257640.jpeg?auto=compress&cs=tinysrgb&w=1920 1920w',
  alt: 'Eko Atlantic City waterfront towers seen across the Atlantic, Lagos',
  caption: 'Eko Atlantic City, Lagos',
  objectPositionClass: 'object-[center_22%]',
};

export const AFRICAN_ARCHITECTURE_SLIDES: DivisionPhotoSlide[] = [
  HERITAGE_LAGOS_PHOTO,
  {
    id: '1787672358119-25cb4c768d14',
    alt: 'Contemporary brick home with a standing-seam metal roof in southern Africa',
    caption: 'Contemporary residential, southern Africa',
  },
  {
    id: '1787672357734-ce060743b60e',
    alt: 'Single-storey concrete homes with columned verandas',
    caption: 'Veranda housing, southern Africa',
  },
];

export const INNOVATION_HERO_SLIDES: DivisionPhotoSlide[] = [
  {
    id: '1744627049721-73c27008ad28',
    alt: 'Engineering team reviewing a 3D BIM model across two screens',
    caption: 'BIM coordination',
  },
  {
    id: '1724814884431-5f931c9620ae',
    alt: 'Steel roof beam grid seen from below',
    caption: 'Structural steel',
  },
  {
    id: '1782879549420-7cd9dc53d334',
    alt: 'Physical architectural model in front of design drawings',
    caption: 'Design development',
  },
];

export const DIVISION_HERO_FALLBACK_SVG: Record<string, string> = {
  construction: 'hero_architecture_build',
  'architecture-and-design': 'project_institutional_civic',
  'project-and-construction-management': 'project_hospitality_commercial',
  'engineering-support': 'engineering_support_structural',
  'building-products': 'hero_architecture_build',
  'sustainability-and-green-building': 'sustainability_green_building',
  'bim-and-vdc': 'engineering_support_structural',
  'drone-surveying-and-mapping': 'engineering_support_structural',
  'construction-engineering-inspection': 'cei_inspection_engineering',
};

export const JOURNAL_FALLBACK_SVG: Record<string, { hero: string; supporting: string }> = {
  'jour-heritage-relaunch': {
    hero: 'hero_architecture_build',
    supporting: 'project_institutional_civic',
  },
  'jour-bim-drone-coordination': {
    hero: 'hero_architecture_build',
    supporting: 'hero_architecture_build',
  },
  'jour-climate-responsive-architecture': {
    hero: 'sustainability_green_building',
    supporting: 'project_urban_park_pavilion',
  },
  'jour-master-planned-communities': {
    hero: 'project_residential_estate',
    supporting: 'hero_architecture_build',
  },
};





