export interface VisionSector {
  id: 'real-estate' | 'energy' | 'agro-technology' | 'logistics';
  eyebrow: string;
  title: string;
  description: string;
  imageBaseUrl: string;
  alt: string;
}

export const VISION_SECTORS: VisionSector[] = [
  {
    id: 'real-estate',
    eyebrow: 'PILLAR 01',
    title: 'Real Estate',
    description:
      'Homes and places that last: our first belief, and the root of our development and brokerage work in South Africa.',
    imageBaseUrl: 'https://images.unsplash.com/photo-1577948000111-9c970dfe3743',
    alt: 'Johannesburg skyline',
  },
  {
    id: 'energy',
    eyebrow: 'PILLAR 02',
    title: 'Energy Infrastructure',
    description:
      'Reliable power as the base of every community, guiding how we design sustainable, energy-ready buildings.',
    imageBaseUrl: 'https://images.unsplash.com/photo-1509391366360-2e959784a276',
    alt: 'Rows of solar panels under a blue sky',
  },
  {
    id: 'agro-technology',
    eyebrow: 'PILLAR 03',
    title: 'Agro-Technology',
    description:
      'Food security through technology, shaping our interest in agro-processing facilities and smart infrastructure.',
    imageBaseUrl: 'https://images.unsplash.com/photo-1627920769541-daa658ed6b59',
    alt: 'Aerial view of crop sprayers moving across a green field',
  },
  {
    id: 'logistics',
    eyebrow: 'PILLAR 04',
    title: 'Logistics',
    description:
      'Moving goods and people efficiently, the thinking behind our factory operations and JOOPR.',
    imageBaseUrl: 'https://images.unsplash.com/photo-1759272840538-ae4b07214c71',
    alt: 'Container truck at a port terminal at sunset',
  },
];

export function buildUnsplashImageProps(baseUrl: string) {
  return {
    src: `${baseUrl}?auto=format&fit=crop&w=1600&q=85`,
    srcSet: `${baseUrl}?auto=format&fit=crop&w=800&q=85 800w, ${baseUrl}?auto=format&fit=crop&w=1600&q=85 1600w`,
  };
}
