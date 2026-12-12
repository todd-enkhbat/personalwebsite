import { motion, useIsPresent, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import type { PublicationFigure, PublicationPiece } from "../data/content";
import { resolvePublicationEmbed, type PublicationMediaEmbed } from "../lib/publicationEmbed";
import { dateline } from "./archive";
import { PublicationSource } from "./PublicationSource";
import "./reader.css";

function Photo({ image, caption }: PublicationFigure) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [enlarged, setEnlarged] = useState(false);
  return <figure className="press-photo">
    <button type="button" onClick={() => { setEnlarged(true); dialog.current?.showModal(); }}
      aria-label={`Enlarge image: ${caption}`} aria-haspopup="dialog">
      <Image src={image} alt={caption} fill sizes="(max-width: 760px) 97vw, 560px" />
      <span aria-hidden="true">+</span>
    </button>
    <figcaption>{caption}</figcaption>
    <dialog ref={dialog} className="press-zoom" aria-label={caption} onClose={() => setEnlarged(false)}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button type="button" onClick={() => dialog.current?.close()} aria-label="Close enlarged image">Close ×</button>
      {enlarged && <Image src={image} alt={caption} fill sizes="95vw" quality={95} />}
    </dialog>
  </figure>;
}

function Recording({ piece, embed }: { piece: PublicationPiece; embed: PublicationMediaEmbed }) {
  const [playing, setPlaying] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const title = piece.recordingTitle ?? piece.title;
  const src = new URL(embed.src);
  if (embed.kind === "youtube") src.searchParams.set("autoplay", "1");

  if (failed) return <p className="press-media-error" role="status">
    The player couldn’t load. Use the recording link in the article to watch it directly.
  </p>;

  return <figure className="press-recording">
    {playing ? <div className={`press-player press-player--${embed.kind}`}>
      {!loaded && <span role="status">Loading recording…</span>}
      <iframe src={src.toString()} title={title} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} allowFullScreen
        allow="autoplay; encrypted-media; picture-in-picture; web-share"
        referrerPolicy={embed.kind === "instagram" ? "no-referrer" : "strict-origin-when-cross-origin"} />
    </div> : (
      <button type="button" onClick={() => setPlaying(true)} aria-label={`Play ${title}`}>
        <Image src={piece.image} alt="" fill sizes="(max-width: 760px) 97vw, 560px" priority />
        <svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="23" /><path d="M20 15l13 9-13 9z" /></svg>
      </button>
    )}
    <figcaption>{title}</figcaption>
  </figure>;
}

function ArticleMedia({ piece }: { piece: PublicationPiece }) {
  const embed = resolvePublicationEmbed(piece);
  if (embed && embed.kind !== "site") return <Recording piece={piece} embed={embed} />;
  return <Photo image={piece.image} caption={piece.imageCaption ?? piece.summary} />;
}

function Reading({ piece }: { piece: PublicationPiece }) {
  return <article className="press-reading" data-piece={piece.id}>
    <header>
      <h2 id="press-title">{piece.title}</h2>
      <div className="press-byline">
        <p>{piece.venue} <span>·</span> <time dateTime={piece.date}>{dateline(piece)}</time></p>
        <PublicationSource venue={piece.venue} full />
      </div>
    </header>
    <div className="press-media"><ArticleMedia piece={piece} /></div>
    <div className="press-copy">
      <p className="press-lead">{piece.intro}</p>
      <p>{typeof piece.body === "string" ? piece.body : piece.body.map(part =>
        typeof part === "string" ? part :
          <a key={part.href} href={part.href} target="_blank" rel="noopener noreferrer">{part.label}</a>
      )}</p>
      {piece.note && <p>{piece.note}</p>}
      {piece.audience && <p className="press-audience">
        {piece.audience.map(stat => `${stat.value} ${stat.label}`).join("  ·  ")}
      </p>}
      {(piece.href || piece.relatedLinks) && <div className="press-sources">
        {piece.href && <a href={piece.href} target="_blank" rel="noopener noreferrer">{piece.linkLabel} ↗</a>}
        {piece.relatedLinks?.map(link => (
          <a href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">{link.label} ↗</a>
        ))}
      </div>}
    </div>
    {piece.figures && <div className="press-figures">
      {piece.figures.map(figure => <Photo key={figure.image} {...figure} />)}
    </div>}
  </article>;
}

type ReaderProps = {
  pieces: PublicationPiece[];
  index: number;
  onChange: (id: string) => void;
  onClose: () => void;
};

export function PublicationReader({ pieces, index, onChange, onClose }: ReaderProps) {
  const reader = useRef<HTMLDialogElement>(null);
  const present = useIsPresent();
  const reduced = useReducedMotion();
  const piece = pieces[index];

  useLayoutEffect(() => {
    const dialog = reader.current!;
    dialog.showModal();
    return () => dialog.close();
  }, []);

  useLayoutEffect(() => {
    reader.current!.scrollTop = 0;
  }, [piece.id]);

  return <motion.dialog ref={reader} className="press-reader" aria-labelledby="press-title"
    initial={{ opacity: 0, y: reduced ? 0 : 24 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: reduced ? 0 : .32, ease: [.22, 1, .36, 1] }}
    exit={{ opacity: 0, y: reduced ? 0 : 10, transition: { duration: reduced ? 0 : .16 } }}
    onCancel={event => {
      if (event.target !== event.currentTarget) return;
      event.preventDefault();
      if (present) onClose();
    }}
    onClick={event => {
      if (event.target === event.currentTarget && present) onClose();
    }}
  >
    <div className="press-tools">
      <button type="button" onClick={onClose} aria-label="Close and return to archive">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M3 17L17 3" /></svg>
        Archive
      </button>
      <span aria-live="polite" aria-atomic="true"><span className="sr-only">{piece.title}, </span>{piece.format}</span>
      {pieces.length > 1 && <div>
        <button type="button" aria-label="Previous entry" onClick={() => onChange(pieces[(index + pieces.length - 1) % pieces.length].id)}>←</button>
        <span>{index + 1} / {pieces.length}</span>
        <button type="button" aria-label="Next entry" onClick={() => onChange(pieces[(index + 1) % pieces.length].id)}>→</button>
      </div>}
    </div>
    <Reading key={piece.id} piece={piece} />
  </motion.dialog>;
}
