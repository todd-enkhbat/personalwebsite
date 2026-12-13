"use client";

import Image from "next/image";
import { type CSSProperties, useLayoutEffect, useRef, useState } from "react";
import imageSizes from "../data/portfolioImageSizes.json";
import { projectImageCredits, projectImageCrops } from "../data/projectMedia";
import type { ProjectImage } from "../data/projectStories";

type PhotoProps = { image: ProjectImage; priority?: boolean };
type Dimensions = { width: number; height: number };

function ImageSurface({ image, size, enlarged, priority }: PhotoProps & { size: Dimensions; enlarged?: boolean }) {
  const [failed, setFailed] = useState(false);
  const crop = projectImageCrops[image.src];
  if (failed) return <span className="photo-unavailable">{image.alt} · Image unavailable</span>;

  const picture = (
    <Image src={image.src} alt={image.alt} width={size.width} height={size.height} quality={enlarged ? 95 : 90}
      onError={() => setFailed(true)} priority={priority}
      sizes={enlarged ? "max(1200px, 180vw)" : "(max-width: 800px) 100vw, (max-width: 1600px) 60vw, 960px"}
      style={crop ? {
        position: "absolute", maxWidth: "none", height: "auto", width: `${size.width / crop.width * 100}%`,
        left: `${-crop.x / crop.width * 100}%`, top: `${-crop.y / crop.height * 100}%`
      } : undefined}
    />
  );
  return crop ? (
    <span className="dossier-image-crop" style={{ aspectRatio: `${crop.width} / ${crop.height}` }}>{picture}</span>
  ) : picture;
}

export function ProjectPhoto({ image, priority }: PhotoProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const [enlarged, setEnlarged] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const credit = projectImageCredits[image.src];
  const size = (imageSizes as Record<string, Dimensions>)[image.src] ?? { width: 1200, height: 800 };
  const dimensions = projectImageCrops[image.src] ?? size;
  const ratio = dimensions.width / dimensions.height;

  useLayoutEffect(() => {
    if (!enlarged) return;
    const modal = dialog.current!;
    modal.showModal();
    return () => modal.close();
  }, [enlarged]);

  useLayoutEffect(() => {
    if (!zoomed) return;
    const box = viewport.current!;
    box.scrollTo((box.scrollWidth - box.clientWidth) / 2, (box.scrollHeight - box.clientHeight) / 2);
    box.focus({ preventScroll: true });
  }, [zoomed]);

  function close() {
    dialog.current?.close();
    setEnlarged(false);
    setZoomed(false);
  }

  return (
    <figure className="dossier-figure" style={{ "--photo-ratio": ratio } as CSSProperties}>
      <button type="button" className="dossier-photo" onClick={() => setEnlarged(true)} aria-label={`Enlarge: ${image.alt}`} aria-haspopup="dialog">
        <ImageSurface image={image} size={size} priority={priority} />
        <span className="photo-expand" aria-hidden="true">
          <svg viewBox="0 0 20 20"><path d="M10 3v14M3 10h14" /></svg>
        </span>
      </button>
      {credit && <figcaption>{credit}</figcaption>}
      {enlarged && (
        <dialog ref={dialog} className="photo-dialog" aria-label={image.alt}
          style={{ width: zoomed ? "96vw" : `min(96vw, ${76 * dimensions.width / dimensions.height}dvh)` }}
          onCancel={event => { event.stopPropagation(); event.preventDefault(); close(); }}
          onClick={event => { if (event.target === event.currentTarget) close(); }}>
          <div className="photo-toolbar">
            <button type="button" onClick={() => setZoomed(value => !value)}>{zoomed ? "Fit image" : "Zoom in"}</button>
            <button type="button" className="photo-close" onClick={close}>Close image ×</button>
          </div>
          <div className="photo-viewport" ref={viewport} tabIndex={zoomed ? 0 : -1} role="group" aria-label="Image detail">
            <div style={zoomed ? { width: `max(175%, ${Math.min(dimensions.width, 1440)}px)` } : undefined}>
              <ImageSurface image={image} size={size} enlarged priority />
            </div>
          </div>
          {credit && <p>{credit}</p>}
        </dialog>
      )}
    </figure>
  );
}
