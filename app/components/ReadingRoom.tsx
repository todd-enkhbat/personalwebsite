"use client";

import Image from "next/image";
import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { BookObject, bookProportions, useBookTurntable, type BookSide } from "./BookModel";
import { ReadingList } from "./ReadingList";
import { readingPhotoRows } from "../data/readingPhotos";
import type { ShelfBook } from "../data/content";

type ReadingRoomProps = {
  featured: ShelfBook[];
  columbia: ShelfBook[];
  email: string;
  links: { label: string; href: string }[];
};

function BookFaceControls({ side, onView }: { side: BookSide; onView: (side: BookSide) => void }) {
  return <div className="reading-book-faces" role="group" aria-label="Book view">
    <button type="button" aria-pressed={side === "front"} onClick={() => onView("front")}>Front cover</button>
    <button type="button" aria-pressed={side === "back"} onClick={() => onView("back")}>Back cover</button>
  </div>;
}

const NOTES_KEY = "feeding-the-mind-notes-v1";

function BookVolume({ book, active, onSelect }: { book: ShelfBook; active: boolean; onSelect: (trigger: HTMLButtonElement) => void }) {
  function onPointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--light-position", `${25 + ((event.clientX - rect.left) / rect.width) * 65}%`);
    event.currentTarget.style.setProperty("--book-tilt-y", `${((event.clientX - rect.left) / rect.width - 0.5) * 28}deg`);
    event.currentTarget.style.setProperty("--book-tilt-x", `${((event.clientY - rect.top) / rect.height - 0.5) * -16}deg`);
  }
  function onPointerLeave(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.style.removeProperty("--light-position");
    event.currentTarget.style.removeProperty("--book-tilt-y");
    event.currentTarget.style.removeProperty("--book-tilt-x");
  }
  return (
    <button type="button" className={`reading-volume reading-volume--${book.id}${active ? " is-active" : ""}`}
      style={bookProportions(book.id)} aria-label={`Open ${book.title} by ${book.author}`} aria-haspopup="dialog"
      onClick={(event) => onSelect(event.currentTarget)} onPointerMove={onPointerMove} onPointerLeave={onPointerLeave}>
      <span className="reading-volume-shadow" aria-hidden="true" />
      <BookObject book={book} />
    </button>
  );
}

function BookInspector({ book, note, onNote, email, onClose }: {
  book: ShelfBook; note: string; onNote: (value: string) => void; email: string; onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const { modelRef, rotation, side, rotate, view, events } = useBookTurntable();
  const [open, setOpen] = useState(false);
  const [closing, setClosing] = useState(false);
  const reduceMotion = useReducedMotion();
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function returnBook() {
    if (closing) return;
    setOpen(false);
    view("front");
    setClosing(true);
    closeTimer.current = setTimeout(onClose, reduceMotion ? 0 : 740);
  }

  useEffect(() => {
    const dialog = dialogRef.current;
    dialog?.showModal();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      if (!closeTimer.current && Math.cos(rotation.current.y * Math.PI / 180) > 0) setOpen(true);
    }, 650);
    return () => {
      window.clearTimeout(timer);
      if (closeTimer.current) clearTimeout(closeTimer.current);
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [rotation]);

  function showFace(nextSide: BookSide) {
    setOpen(false);
    view(nextSide);
  }
  useEffect(() => { if (side === "back") setOpen(false); }, [side]);

  const body = `Hi Todd,\n\nI'd like to discuss ${book.title} by ${book.author}.` + (note.trim() ? `\n\n${note.trim()}` : "");
  const discussHref = `mailto:${email}?subject=${encodeURIComponent(`Discuss ${book.title}`)}&body=${encodeURIComponent(body)}`;

  return (
    <dialog className={`book-inspector${closing ? " is-returning" : ""}`} ref={dialogRef} aria-labelledby="book-inspector-title"
      onCancel={(event) => { event.preventDefault(); returnBook(); }} onClick={(event) => { if (event.target === event.currentTarget) returnBook(); }}>
      <div className="book-inspector-layout">
        <button className="book-inspector-close" type="button" onClick={returnBook} disabled={closing} aria-label="Return book to shelf">×</button>
        <div className="book-inspector-display">
          <p className="book-inspector-eyebrow">On the reading table</p>
          <div className="book-inspector-stage reading-book-turntable" role="group" tabIndex={0}
            aria-label="3D book. Drag to rotate, or use the arrow keys."
            {...events}>
            <div className={`book-inspector-model reading-volume--${book.id}${open ? " is-open" : ""}`} style={bookProportions(book.id)} ref={modelRef}>
              <BookObject book={book} open={open} />
            </div>
            <span className="book-inspector-shadow" aria-hidden="true" />
          </div>
          <p className="book-inspector-hint">Drag to turn the book</p>
          <BookFaceControls side={side} onView={showFace} />
          <div className="book-inspector-controls">
            <button type="button" aria-label="Rotate book left" onClick={() => rotate(rotation.current.x, rotation.current.y - 35)}>←</button>
            <button type="button" className="book-cover-toggle" aria-pressed={open} onClick={() => { view("front"); setOpen((value) => !value); }}>{open ? "Close the cover" : "Open the cover"}</button>
            <button type="button" aria-label="Rotate book right" onClick={() => rotate(rotation.current.x, rotation.current.y + 35)}>→</button>
          </div>
        </div>
        <div className="book-inspector-copy">
          <span className="kicker">Currently reading</span>
          <h2 id="book-inspector-title">{book.title}</h2>
          <p className="book-inspector-author">{book.author}</p>
          <div className="reading-conversation-form">
            <label htmlFor="reading-note">A thought to discuss</label>
            <textarea id="reading-note" value={note} rows={4} placeholder="Write a thought or question…" onChange={(event) => onNote(event.target.value)} />
            <a className="reading-discuss" href={discussHref}>Discuss this book <span aria-hidden="true">↗</span></a>
          </div>
        </div>
      </div>
    </dialog>
  );
}

export function ReadingRoom({ featured, columbia, email, links }: ReadingRoomProps) {
  const [selectedId, setSelectedId] = useState(featured[0]?.id ?? "");
  const [inspected, setInspected] = useState<ShelfBook | null>(null);
  const [photosPaused, setPhotosPaused] = useState(false);
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [notesLoaded, setNotesLoaded] = useState(false);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(NOTES_KEY);
      if (saved) setNotes(JSON.parse(saved) as Record<string, string>);
    } catch {
      // Private browsing may block storage; the field remains editable.
    }
    setNotesLoaded(true);
  }, []);

  useEffect(() => {
    if (!notesLoaded) return;
    try {
      window.localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch {
      // The current edit still works when storage is unavailable.
    }
  }, [notes, notesLoaded]);

  const selected = featured.find((book) => book.id === selectedId) ?? featured[0];
  if (!selected) return null;

  return (
    <main className="reading-room">
      <header className="reading-intro">
        <div>
          <p className="kicker">Feeding the mind</p>
          <h1>Currently<br />reading.</h1>
        </div>
        <div className="reading-commentary">
          <p>What would it take to build political institutions beyond Earth? Why does time seem to run in just one direction? Those questions sit side by side on my desk right now. Below are the books I’m reading, my longer list from Worldview and the texts from Columbia’s Contemporary Civilization courses.</p>
        </div>
      </header>

      <section className="reading-feature" aria-labelledby="reading-current-title">
        <div className="reading-feature-heading">
          <h2 id="reading-current-title">Currently reading</h2>
          <span><span className="reading-hint-desktop">Pick up a book to open it</span><span className="reading-hint-mobile">Tap to open</span> ↗</span>
        </div>

        <div className="reading-feature-stage">
          <div className="reading-feature-books">
            {featured.map((book, index) => (
              <div className="reading-feature-slot" key={book.id}>
                <span className="reading-feature-number">0{index + 1}</span>
                <BookVolume
                  book={book}
                  active={book.id === selected.id}
                  onSelect={(trigger) => { openerRef.current = trigger; setSelectedId(book.id); setInspected(book); }}
                />
                <div className="reading-feature-caption">
                  <strong>{book.title}</strong>
                  <span>{book.author}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="reading-feature-ledge" aria-hidden="true" />
        </div>
      </section>

      <ReadingList columbia={columbia} />

      <section className="reading-collage calendar-gallery" data-paused={photosPaused}
        aria-label="Reading rooms, books, and places of thought">
        <div className="reading-collage-toolbar">
          <button className="reading-collage-motion-control" type="button" aria-pressed={photosPaused}
            onClick={() => setPhotosPaused((paused) => !paused)}>{photosPaused ? "Resume photos" : "Pause photos"}</button>
        </div>
        {readingPhotoRows.map((row, rowIndex) => (
          <div key={rowIndex} className="reading-photo-row calendar-gallery__row" role="group" tabIndex={0}
            aria-label={`Photo row ${rowIndex + 1} of 3. Photos pause while focused.`}>
            <div className="reading-photo-track" style={{
              "--photo-duration": `${row.reduce((width, photo) => width + (photo.wide ? 280 : 160) + 12, 0) / 5}s`,
              "--photo-direction": rowIndex === 1 ? "reverse" : "normal"
            } as CSSProperties}>
              {[0, 1].map((copy) => (
                <div key={copy} className="reading-photo-set" aria-hidden={copy === 1 ? true : undefined}>
                  {row.map((photo) => (
                    <figure key={photo.src} className={`calendar-gallery__frame${photo.wide ? " calendar-gallery__frame--wide" : ""}`}>
                      <Image quality={90} src={photo.src} alt={copy === 1 ? "" : photo.alt} width={photo.width} height={photo.height}
                        sizes={photo.wide ? "280px" : "160px"} className="calendar-gallery__image" />
                    </figure>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {inspected ? (
        <BookInspector book={inspected} note={notes[inspected.id] ?? ""} email={email}
          onNote={(value) => setNotes((current) => ({ ...current, [inspected.id]: value }))}
          onClose={() => { setInspected(null); requestAnimationFrame(() => openerRef.current?.focus()); }} />
      ) : null}
      <footer className="reading-links">
        {links.map((link) => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
      </footer>
    </main>
  );
}
