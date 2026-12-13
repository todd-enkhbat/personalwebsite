import type { ProjectStory } from './projectStories';

type ChapterSelection = { label: string; images: string[]; pair?: boolean | 'afterLead'; omit?: boolean };
const media = (...names: string[]) => names.map(name => `/paper-assets/${name}`);

// A project narrative is a selection, not an automatic dump of its archive.
// Original media remains in projectStories; only evidence relevant to each
// chapter is shown here, once per project.
const selections: Record<string, ChapterSelection[]> = {
  nomos: [
    { label: 'Satellite imagery', images: media('nomos-reference/console-example.webp') },
    { label: 'Ground stations', images: [] }
  ],
  trex: [
    { label: 'Spacecraft design', images: media('trex-sat.jpg', 'trex-diagram.jpg') },
    { label: 'Observing Sagittarius A*', images: media('trex-antenna.jpg', 'trex-fig2.jpg'), pair: true }
  ],
  ares: [
    { label: 'Choosing a site', images: media('ares-topview.jpg') },
    { label: 'Building the shelter', images: media('ares-section.jpg', 'ares-dome.png') },
    { label: 'Deployment', images: media('ares-baseaxo.jpg') }
  ],
  halo: [
    { label: 'The linkage', images: media('halo-cad.jpg') },
    { label: 'Bench integration', images: media('halo/electronics-photo.jpg', 'halo/bench-photo.jpg'), pair: true }
  ],
  ondo: [
    { label: 'GerGrid', images: media('pub-gergrid-ui.png', 'pub-gergrid-before-after.png') },
    { label: 'Investor briefings', images: media('pub-ondo-flag.jpg') }
  ],
  'mars-v': [
    { label: 'The field suit', images: media('marsv-eva-crew.png', 'mars-v/spacesuit-cutout.png') },
    { label: 'Public outreach', images: media('mars-v/spot-stage.jpg') }
  ],
  thrive: [
    { label: 'Grower interviews', images: media('thrive-strata-farm.jpg') },
    { label: 'Local installations', images: media('thrive-product.jpg') }
  ],
  micc: [{ label: 'Equity research', images: media('micc-folio.webp') }, { label: 'Investor memoranda', images: [] }],
  hur: [
    { label: 'Student programs', images: media('hur-website/science-cafe.webp', 'hur-website/coaching.webp'), pair: true },
    { label: 'The platform', images: [] },
    { label: 'Student stories', images: media('hur-website/nyu.webp', 'hur-website/barnard.webp'), pair: true }
  ],
  cfa: [{ label: 'Modeling K2-18b', images: [] }],
  'trend-mart': [{ label: 'Retail operations', images: media('trend-store.jpg') }, { label: 'Three brands', images: [] }],
  csi: [{ label: 'Materials', images: [] }, { label: 'Measurements', images: media('csi-thermal-review.jpg') }],
  'balloon-summit': [{ label: 'Launch & conference', images: media('balloon-summit-poster.jpg') }],
  'starry-tours': [{ label: 'At the telescope', images: media('starry-tours-cosmos.jpg') }],
  kublai: [
    { label: 'Soyuz 39', images: media('kublai/soyuz-39.webp', 'kublai/soyuz-training.webp', 'kublai/salyut-6.webp'), pair: 'afterLead' },
    { label: 'Eclipse research', images: media('kublai/telescope-monochrome.jpg', 'kublai/telescope-detector.jpg'), pair: true },
    { label: 'Public astronomy', images: media('kublai/observatory-aerial.jpg', 'kublai/gurragchaa.webp'), pair: true },
    { label: 'Solar images', images: [], omit: true }
  ],
  piano: [{ label: 'Performances', images: [] }]
};

// This CAD export contains black side bars. Crop the displayed viewport, keeping
// the original file and all four CAD views intact in both inline and zoom views.
export const projectImageCrops: Record<string, { x: number; y: number; width: number; height: number }> = {
  '/paper-assets/halo-cad.jpg': { x: 256, y: 0, width: 1454, height: 396 }
};

// Visible captions are reserved for credit or a necessary distinction from
// personal project results. Other images are described by their alt text.
export const projectImageCredits: Record<string, string> = {
  '/paper-assets/trex-sgr-a.jpg': 'Sagittarius A* · EHT Collaboration, CC BY 4.0. The proposed telescope’s target.',
  '/paper-assets/nomos-reference/coast.webp': 'Pacific coast at night, NASA.',
  '/paper-assets/nomos-reference/console-example.webp': 'Modified Copernicus Sentinel data (2026) via Microsoft Planetary Computer.',
  '/paper-assets/kublai/solar-eclipse.jpg': 'The solar corona during a total eclipse. Kublai Institute archive.',
  '/paper-assets/kublai/gurragchaa.webp': 'With Jügderdemidiin Gürragchaa at the institute.',
  '/paper-assets/kublai/soyuz-39.webp': 'Vladimir Dzhanibekov and Jügderdemidiin Gürragchaa. Soyuz 39 photographs by Roscosmos and TASS, via Spacefacts.',
  '/paper-assets/kublai/soyuz-training.webp': 'Training for Soyuz 39.',
  '/paper-assets/kublai/salyut-6.webp': 'Gürragchaa aboard Salyut 6.',
  '/paper-assets/trend-hero.jpg': 'Toy inventory · Reference photograph',
  '/paper-assets/halo/bench-photo.jpg': 'The assembled prototype and its bench electronics.',
  '/paper-assets/cfa-k218b.jpg': 'Artist’s illustration of K2-18b, not an observation.',
  '/paper-assets/thrive-strata-farm.jpg': 'Thrive Agritech installation.',
  '/paper-assets/thrive-product.jpg': 'Thrive Agritech lighting hardware.',
  '/paper-assets/pub-ondo-flag.jpg': 'ONDO Space team and company hardware.',
  '/paper-assets/trend-store.jpg': 'Original Trend Home brand material.'
};

const canonicalSource = (src: string) => src.replace('nomos-bg-still.png', 'nomos-card-hero.png');

export function projectChapters(story: ProjectStory) {
  const seen = new Set<string>();
  const bySource = new Map(story.images.map(image => [image.src, image]));
  return story.chapters.flatMap((chapter, index) => {
    const selection = selections[story.id]?.[index];
    if (selection?.omit) return [];
    const selected = selection?.images ?? [chapter.image, ...(chapter.supportingImages ?? [])]
      .filter((value): value is number => value !== undefined)
      .map(value => story.images[value]?.src).filter((src): src is string => Boolean(src));
    const images = selected.flatMap(src => {
      const image = bySource.get(src);
      const canonical = canonicalSource(src);
      if (!image || seen.has(canonical)) return [];
      seen.add(canonical);
      return [image];
    });
    return [{ chapter, index, images, label: selection?.label ?? chapter.title, pair: selection?.pair }];
  });
}
