"use client";

import Image from "next/image";
import { useRef, useState } from "react";

type ReferenceImage = { src: string; alt: string; caption: string; width: number; height: number };

function NomosPhoto({ photo }: { photo: ReferenceImage }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const { width, height, src, alt, caption } = photo;
  return <figure className="nomos-photo">
    <button type="button" onClick={() => dialog.current?.showModal()} aria-label={`Enlarge: ${alt}`} aria-haspopup="dialog">
      <Image src={src} alt={alt} width={width} height={height} sizes="(max-width: 800px) 92vw, 52vw" />
    </button>
    <figcaption>{caption}</figcaption>
    <dialog className="nomos-photo-lightbox" ref={dialog} aria-label={alt}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button type="button" onClick={() => dialog.current?.close()}>Close image</button>
      <Image src={src} alt={alt} width={width} height={height} sizes="95vw" quality={95} />
    </dialog>
  </figure>;
}

const harborViews = [
  {
    label: "Request",
    description: "Find the latest image covering all of New York Harbor between October 4 and November 3, 2026.",
  },
  {
    label: "Archive search",
    description: "Sentinel-2C captured the harbor on November 2. The scene was already on the ground, so the request needed no new satellite pass.",
  },
  {
    label: "Result",
    description: "Astra fetched 10.49 MB of a 313.22 MB file. A local CPU cropped the harbor to 785 × 1024 pixels and produced a GeoTIFF and a PNG.",
  }
];

export function NomosHarbor() {
  const [active, setActive] = useState(0);
  const result = active === 2;
  const caption = "Modified Copernicus Sentinel data (2026) via Microsoft Planetary Computer.";
  return <section id="continuity" className="nomos-band nomos-harbor">
    <div>
      <h2>Find an image of <em>New York Harbor</em></h2>
      <div role="group" aria-label="Recorded satellite request" className="nomos-stages">
        {harborViews.map((view, index) =>
          <button key={view.label} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{view.label}</button>
        )}
      </div>
      <p aria-live="polite">{harborViews[active].description}</p>
      <div className="nomos-links">
        <a href="https://nomosorbital.com/console?scene=new-york">Try in Console</a>
        <a href="https://nomosorbital.com/images/scenes/new-york.tif">GeoTIFF</a>
      </div>
    </div>
    <NomosPhoto photo={result
      ? { src: "/paper-assets/nomos-reference/new-york.webp", alt: "Satellite image of Lower Manhattan, Brooklyn, and New York Harbor", width: 785, height: 1024, caption }
      : { src: "/paper-assets/nomos-reference/harbor.webp", alt: "New York City and the surrounding coastline from Sentinel-2C", width: 1350, height: 1372, caption }} />
  </section>;
}

export function NomosRecordGallery() {
  return <NomosPhoto photo={{
    src: "/paper-assets/nomos-reference/production.webp", alt: "A gloved technician handling two golden phonograph records",
    caption: "Making the Voyager Golden Record, NASA.", width: 1280, height: 1296
  }} />;
}

export function NomosProductPreview() {
  return <NomosPhoto photo={{
    src: "/paper-assets/nomos-reference/atlas.webp", alt: "The current Nomos console with a globe for choosing an observation area",
    caption: "The Nomos console, with simulated orbits and reference sites. Globe imagery by NASA Blue Marble, 2004.", width: 1440, height: 940
  }} />;
}
