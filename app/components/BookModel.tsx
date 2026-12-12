import Image from "next/image";
import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import selectedEditions from "../data/bookEditions.json";
import type { ShelfBook } from "../data/content";
import type { Jacket } from "../data/worldviewBooks";

type BookEdition = {
  cover: string;
  width: number;
  height: number;
  isbn: string;
  publisher: string;
  binding: string;
  editionTitle: string;
  editionNote: string;
  source: string;
  finish: string;
  palette: string[];
};
const bookEditions: Record<string, BookEdition | undefined> = selectedEditions;

export function bookProportions(id: string): CSSProperties {
  const edition = bookEditions[id];
  return edition ? { "--cover-ratio": edition.height / edition.width } as CSSProperties : {};
}

// Finishes are rendering treatments; the original edition artwork stays intact.
function bookFinish(id: string) {
  if (bookEditions[id]) return bookEditions[id]!.finish;
  if (["nomos-of-the-earth", "groundwork", "wealth-of-nations", "city-of-god"].includes(id)) return "cloth";
  if (["human-condition", "time-and-chance", "quran", "meditations"].includes(id)) return "satin";
  return "laminated";
}

// The mark is the original transparent header asset, used as an alpha mask.
// Palettes belong to this personal library treatment, not the publishers' editions.
const libraryPalettes = [
  ["#203f42", "#ead6a2", "#9cbbaf"],
  ["#242927", "#e4d1a5", "#8c9482"],
  ["#6a3447", "#f0d6b9", "#b78691"],
  ["#b76135", "#352819", "#e5aa75"],
  ["#26394e", "#dfd5bb", "#8397ad"],
  ["#5a342b", "#edc997", "#b78363"]
];
function bookPalette(id: string): CSSProperties {
  const featured: Record<string, number> = { dispossessed: 0, "nomos-of-the-earth": 1, "human-condition": 2, "time-and-chance": 3 };
  const index = featured[id] ?? [...id].reduce((sum, char) => sum + char.charCodeAt(0), 0) % libraryPalettes.length;
  const [base, foil, accent] = bookEditions[id]?.palette ?? libraryPalettes[index];
  return { "--spine-color": base, "--spine-ink": foil, "--book-foil": foil, "--back-accent": accent } as CSSProperties;
}

export type BookSide = "front" | "back";

// Continuous dragging updates CSS directly; React only tracks a change of face.
export function useBookTurntable() {
  const modelRef = useRef<HTMLDivElement>(null);
  const rotation = useRef({ x: -8, y: 24 });
  const drag = useRef<{ x: number; y: number; rx: number; ry: number } | null>(null);
  const sideRef = useRef<BookSide>("front");
  const [side, setSide] = useState<BookSide>("front");
  function rotate(x: number, y: number) {
    rotation.current = { x: Math.max(-35, Math.min(35, x)), y };
    modelRef.current?.style.setProperty("--inspect-x", `${rotation.current.x}deg`);
    modelRef.current?.style.setProperty("--inspect-y", `${y}deg`);
    modelRef.current?.style.setProperty("--light-position", `${50 + Math.sin(y * Math.PI / 180) * 38}%`);
    const nextSide = Math.cos(y * Math.PI / 180) < 0 ? "back" : "front";
    if (sideRef.current !== nextSide) { sideRef.current = nextSide; setSide(nextSide); }
  }
  function view(nextSide: BookSide) {
    const target = nextSide === "back" ? 204 : 24;
    rotate(-8, target + Math.round((rotation.current.y - target) / 360) * 360);
  }
  const events = {
    onPointerDown(event: PointerEvent<HTMLDivElement>) {
      if (event.button !== 0 || !event.isPrimary) return;
      drag.current = { x: event.clientX, y: event.clientY, rx: rotation.current.x, ry: rotation.current.y };
      event.currentTarget.setPointerCapture(event.pointerId);
      event.currentTarget.dataset.dragging = "true";
    },
    onPointerMove(event: PointerEvent<HTMLDivElement>) {
      if (!drag.current) return;
      rotate(drag.current.rx - (event.clientY - drag.current.y) * .25, drag.current.ry + (event.clientX - drag.current.x) * .6);
    },
    onPointerUp(event: PointerEvent<HTMLDivElement>) {
      drag.current = null;
      delete event.currentTarget.dataset.dragging;
      if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
    },
    onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      event.stopPropagation();
      if (event.key === "Home" || event.key === "End") { view(event.key === "Home" ? "front" : "back"); return; }
      rotate(rotation.current.x + (event.key === "ArrowUp" ? -10 : event.key === "ArrowDown" ? 10 : 0),
        rotation.current.y + (event.key === "ArrowLeft" ? -25 : event.key === "ArrowRight" ? 25 : 0));
    }
  };
  return { modelRef, rotation, side, rotate, view, events: { ...events, onPointerCancel: events.onPointerUp } };
}

export function BookObject({ book, open = false, jacket, children }: {
  book: ShelfBook; open?: boolean; jacket?: Jacket; children?: ReactNode;
}) {
  return (
    <span className={`reading-volume-object${open ? " is-open" : ""}`} data-finish={jacket ? "cloth" : bookFinish(book.id)}
      style={jacket ? {
        "--spine-color": jacket.base, "--spine-ink": jacket.foil, "--book-foil": jacket.foil, "--back-accent": jacket.foil
      } as CSSProperties : bookPalette(book.id)} aria-hidden="true">
      <span className="reading-volume-back">
        <span className="reading-back-art" />
        <span className="reading-back-grain" />
        <span className="reading-back-seal"><span className="reading-back-seal-ink" /><span className="reading-back-seal-light" /></span>
        <span className="reading-back-colophon"><strong>{book.title}</strong><em>{book.author}</em></span>
        <span className="reading-back-light" />
        <span className="reading-back-board" />
      </span>
      <span className="reading-volume-spine"><span>{book.spineLabel ?? book.title}</span></span>
      <span className="reading-volume-pages" />
      <span className="reading-volume-top" />
      <span className="reading-volume-bottom" />
      <span className="reading-title-page">
        <span className="reading-page-label">From the reading shelf</span>
        <strong>{book.title}</strong>
        <em>{book.author}</em>
        <span className="reading-page-ornament reading-ex-libris-mark" />
        <small>Tsogt Enkhbat</small>
      </span>
      <span className="reading-turning-page reading-turning-page--one" />
      <span className="reading-turning-page reading-turning-page--two" />
      <span className="reading-cover-hinge">
        <span className="reading-volume-front">
          {children ?? <Image src={book.cover} alt="" fill sizes="(max-width: 700px) 42vw, 540px" quality={95} priority={book.id === "dispossessed"} />}
          <span className="reading-volume-texture" />
          {!jacket && <span className="reading-volume-print-light" style={{ backgroundImage: `url("${book.cover}")` } as CSSProperties} />}
          <span className="reading-volume-sheen" />
          <span className="reading-volume-binding" />
        </span>
        <span className="reading-cover-inside">
          <span>Ex libris</span><span className="reading-endpaper-mark" /><small>Tsogt Enkhbat</small>
        </span>
      </span>
    </span>
  );
}
