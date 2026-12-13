import { motion, useIsPresent, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import imageSizes from "../data/portfolioImageSizes.json";
import { deeptechGuests, type PublicationFigure, type PublicationPiece } from "../data/content";
import { resolvePublicationEmbed, type PublicationMediaEmbed } from "../lib/publicationEmbed";
import { dateline } from "./archive";
import { PublicationSource } from "./PublicationSource";
import "./reader.css";

function Photo({ image, caption }: PublicationFigure) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [enlarged, setEnlarged] = useState(false);
  const size = (imageSizes as Record<string, { width: number; height: number }>)[image] ?? { width: 1200, height: 800 };
  return <figure className="press-photo" style={{ flexGrow: size.width / size.height }}>
    <button type="button" onClick={() => { setEnlarged(true); dialog.current?.showModal(); }}
      aria-label={`Enlarge image: ${caption}`} aria-haspopup="dialog">
      <Image src={image} alt={caption} {...size} sizes="(max-width: 760px) 94vw, 560px" />
    </button>
    <figcaption>{caption}</figcaption>
    <dialog ref={dialog} className="press-zoom" aria-label={caption} onClose={() => setEnlarged(false)}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <button type="button" onClick={() => dialog.current?.close()} aria-label="Close enlarged image">Close</button>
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
  </figure>;
}

function ArticleMedia({ piece }: { piece: PublicationPiece }) {
  const embed = resolvePublicationEmbed(piece);
  if (embed && embed.kind !== "site") return <Recording piece={piece} embed={embed} />;
  return <Photo image={piece.image} caption={piece.imageCaption ?? piece.summary} />;
}

// Profiles link to the interviewees. The batch mark refers to the guests’ companies.
const guests = [
  { name: "Philip Johnston", company: "Starcloud", logo: "starcloud", slug: "philip-johnston" },
  { name: "Ashi Dissanayake", company: "Spaceium", logo: "spaceium", slug: "ashi-dissanayake" },
  { name: "Skyler Chan", company: "GRU Space", logo: "gru-space", slug: "skyler-chan" }
];

function DeeptechGuests() {
  return <section className="press-guests" aria-label="Deeptech Decoded guests">
    <div className="press-guest-count">
      <a href="https://deeptech-decoded.com/guests" target="_blank" rel="noopener noreferrer">{deeptechGuests.total} guests</a>
      <span><Image src="/paper-assets/orgs/y-combinator.svg" width={23} height={23} alt="" />
        {deeptechGuests.yc} guests from Y Combinator batches
      </span>
    </div>
    <div className="press-guest-logos">
      {guests.map(guest => <a key={guest.slug} href={`https://deeptech-decoded.com/guests/${guest.slug}`} target="_blank" rel="noopener noreferrer">
        <Image src={`/paper-assets/orgs/${guest.logo}.svg`} width={154} height={36} alt={guest.company} />
        <span>{guest.name}</span>
      </a>)}
    </div>
  </section>;
}

function Reading({ piece }: { piece: PublicationPiece }) {
  return <article className="press-reading" data-piece={piece.id}>
    <header>
      {piece.id === "johnathan-bi" && <Image className="press-library" src="/paper-assets/reading-collage/lamplit-shelves.jpg" fill sizes="(max-width: 760px) 100vw, 1120px" alt="" priority />}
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
        {piece.href && <a href={piece.href} target="_blank" rel="noopener noreferrer">{piece.linkLabel}</a>}
        {piece.relatedLinks?.map(link => (
          <a href={link.href} key={link.href} target="_blank" rel="noopener noreferrer">{link.label}</a>
        ))}
      </div>}
    </div>
    {piece.id === "deeptech-decoded" && <DeeptechGuests />}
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
      <span className="sr-only" aria-live="polite" aria-atomic="true">{piece.title}</span>
      {pieces.length > 1 && <div>
        <button type="button" aria-label="Previous entry" onClick={() => onChange(pieces[(index + pieces.length - 1) % pieces.length].id)}>←</button>
        <span>{index + 1} / {pieces.length}</span>
        <button type="button" aria-label="Next entry" onClick={() => onChange(pieces[(index + 1) % pieces.length].id)}>→</button>
      </div>}
    </div>
    <Reading key={piece.id} piece={piece} />
  </motion.dialog>;
}
