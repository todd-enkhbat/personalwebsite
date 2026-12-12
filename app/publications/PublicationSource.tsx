import Image from "next/image";
import { publicationSites, type PublicationPiece, type PublicationSite } from "../data/content";

export function PublicationSource({ venue, full = false }: {
  venue: PublicationPiece["venue"];
  full?: boolean;
}) {
  const site: PublicationSite = publicationSites[venue];
  const external = site.href.startsWith("https://");
  const destination = external ? new URL(site.href).hostname.replace(/^www\./, "") : "Portfolio";
  const label = full ? destination : site.shortName;

  return (
    <a className="press-site" href={site.href} target="_blank" rel="noopener noreferrer"
      title={`${venue} · ${destination}`} aria-label={`${full ? label + " · " : ""}${venue}, opens in a new tab`}>
      {site.logo && (full || !site.wordmark) && (
        <Image src={site.logo} className={site.wordmark ? "press-wordmark" : "press-symbol"}
          alt="" width={site.wordmark ? 72 : 24} height={24} unoptimized />
      )}
      <strong>{label}</strong>
      <svg aria-hidden="true" viewBox="0 0 12 12"><path d="M1.5 10.5l9-9M3 1.5h7.5V9" /></svg>
    </a>
  );
}
