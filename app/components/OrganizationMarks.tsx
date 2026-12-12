import Image from 'next/image';
import type { OrganizationMark } from '../data/projectExhibits';
import imageSizes from '../data/portfolioImageSizes.json';

export function OrganizationMarks({ marks }: { marks: OrganizationMark[] }) {
  return <span className="organization-marks">{marks.map(mark => {
    const size = mark.src ? (imageSizes as Record<string, { width: number; height: number }>)[mark.src] : undefined;
    return <span className="organization-mark" key={mark.name} title={`${mark.name}: ${mark.relationship}`}>
      {mark.src ? <Image src={mark.src} width={size?.width ?? 90} height={size?.height ?? 28} alt={`${mark.name}: ${mark.relationship}`} /> : <span role="img" aria-label={`${mark.name}: ${mark.relationship}`}>{mark.wordmark}</span>}
    </span>;
  })}</span>;
}
