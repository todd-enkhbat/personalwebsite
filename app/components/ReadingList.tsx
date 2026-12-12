import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { columbiaEntry, readingThemes } from "../data/columbiaBooks";
import { artwork, worldviewBooks, type ReadingEntry } from "../data/worldviewBooks";
import type { ShelfBook } from "../data/content";
import { BookObject, bookProportions, useBookTurntable } from "./BookModel";

const number = (n: number) => String(n).padStart(2, "0");
const normalize = (s: string) => s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
const ease = [0.2, 0.75, 0.2, 1] as const;

function Arrow({ back = false }: { back?: boolean }) {
  return <svg aria-hidden="true" width="32" height="20" viewBox="0 0 32 20" fill="none" stroke="currentColor" strokeWidth="1.3">
    <path transform={back ? "rotate(180 16 10)" : undefined} d="M1 10h29m-9-9 9 9-9 9" />
  </svg>;
}

// The illustrated jackets and their thumbnails share one layout, scaled with container units.
function Cover({ book, miniature = false }: { book: ReadingEntry; miniature?: boolean }) {
  const { title, author, jacket } = book;
  const [failed, setFailed] = useState(false);
  const art = !failed && <Image src={book.cover} alt="" fill unoptimized={Boolean(jacket) && !miniature}
    sizes={miniature ? "48px" : "(max-width: 680px) 52vw, 460px"}
    onError={() => setFailed(true)} draggable={false} />;
  if (!jacket && !failed) return art;
  const size = title.length > 42 ? 8.8 : title.length > 30 ? 10.6 : title.length > 19 ? 12.4 : 14;
  return <span className="shelf-jacket" data-design={jacket?.layout ?? "folio"} style={{
    "--cloth": jacket?.base ?? "#332822", "--foil": jacket?.foil ?? "#f0debb", "--type-size": size + "cqi"
  } as CSSProperties}>
    <span className="shelf-print" data-art={book.art}>{art}</span>
    <span className="shelf-lettering">
      <span>{author}</span>
      <strong>{title}</strong>
    </span>
    <span className="shelf-imprint reading-ex-libris-mark" />
  </span>;
}

function Turntable({ book }: { book: ReadingEntry }) {
  const { modelRef, side, view, events } = useBookTurntable();
  const press = useRef<{ x: number; y: number } | null>(null);
  const flip = () => view(side === "front" ? "back" : "front");
  return <div className="shelf-object">
    <div className="shelf-model reading-book-turntable" tabIndex={0} role="button"
      aria-label={`Turn ${book.title}. Drag or use arrow keys to rotate. Home shows the front, End shows the back.`}
      style={bookProportions(book.id)} {...events}
      onPointerDown={(event) => {
        if (!event.isPrimary || event.button !== 0) return;
        press.current = { x: event.clientX, y: event.clientY };
        events.onPointerDown(event);
      }}
      onPointerMove={(event) => {
        const start = press.current;
        if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 5) press.current = null;
        if (!press.current) events.onPointerMove(event);
      }}
      onClick={(event) => { if (press.current || !event.detail) flip(); press.current = null; }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); flip(); }
        else events.onKeyDown(event);
      }}>
      <div ref={modelRef}>
        <BookObject book={book} jacket={book.jacket}><Cover book={book} /></BookObject>
      </div>
    </div>
    <button type="button" className="shelf-flip" onClick={flip}>
      <svg width="23" height="17" viewBox="0 0 24 17" fill="none" stroke="currentColor" aria-hidden="true">
        <path d="M9 12C-4 10 0 4 12 4s16 6 3 8m3-4-4 4 5 3" />
      </svg>
      {side === "front" ? "Turn book" : "Show front"}
    </button>
  </div>;
}

function BookIndex({ books, selected, initialTopic, choose }: {
  books: ReadingEntry[]; selected: number; initialTopic: string; choose: (index: number) => void;
}) {
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState(initialTopic);
  const search = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLDivElement>(null);
  useEffect(() => { search.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { if (list.current) list.current.scrollTop = 0; }, [query, topic]);
  const terms = normalize(query.trim()).split(/\s+/);
  const matches = books.map((book, index) => ({ book, index })).filter(({ book }) => {
    const text = normalize([book.title, book.author, book.topic].join(" "));
    return (!topic || book.topic === topic) && terms.every((word) => text.includes(word));
  });

  return <div className="shelf-index">
    <div className="shelf-search">
      <label>
        <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" aria-hidden="true">
          <circle cx="8" cy="8" r="6.5"/><path d="m13 13 6 6"/>
        </svg>
        <input type="search" placeholder="Title or author" aria-label="Search books by title or author"
          value={query} onChange={(event) => setQuery(event.target.value)} ref={search}
          onKeyDown={(event) => {
            if (event.key !== "Enter" || event.nativeEvent.isComposing || !matches.length) return;
            // Selection returns focus to Index. Don't also activate it with this Enter.
            event.preventDefault();
            choose(matches[0].index);
          }} />
      </label>
      <select aria-label="Filter by subject" value={topic} onChange={(event) => setTopic(event.target.value)}>
        <option value="">All subjects</option>
        {[...new Set(books.map((entry) => entry.topic))].sort().map((value) => <option key={value}>{value}</option>)}
      </select>
    </div>
    <span className="sr-only" role="status">{matches.length} matching books</span>
    <div className="shelf-results" ref={list}>
      {!matches.length && <p>No books match. <button type="button" onClick={() => {
        setQuery(""); setTopic(""); search.current?.focus({ preventScroll: true });
      }}>Clear filters</button></p>}
      {matches.map(({ book, index }) =>
        <div className="shelf-row" key={book.id}>
          <button type="button" aria-current={index === selected ? "true" : undefined} onClick={() => choose(index)}>
            <span>{number(index + 1)}</span>
            <span className="shelf-mini" aria-hidden="true"><Cover book={book} miniature /></span>
            <span className="shelf-row-text"><strong>{book.title}</strong><em>{book.author}</em></span>
          </button>
          <a href={book.source} target="_blank" rel="noreferrer" aria-label={`More about ${book.title}`}>↗</a>
        </div>)}
    </div>
  </div>;
}

export function ReadingList({ columbia }: { columbia: ShelfBook[] }) {
  const core = useMemo(() => columbia.map(columbiaEntry), [columbia]);
  const [collection, setCollection] = useState<"worldview" | "columbia">("worldview");
  const [positions, setPositions] = useState({ worldview: 0, columbia: 0 });
  const [direction, setDirection] = useState(0);
  const [indexOpen, setIndexOpen] = useState(false);
  const [initialTopic, setInitialTopic] = useState("");
  const [preview, setPreview] = useState<number | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const region = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const books = collection === "worldview" ? worldviewBooks : core;
  const position = positions[collection];
  const book = books[position];

  useEffect(() => {
    // Keep links to the old subject tabs usable.
    function followTopic() {
      const topic = readingThemes.find(({ id }) => location.hash === "#reading-" + id);
      if (topic) {
        setCollection("columbia");
        setInitialTopic(topic.title);
        setIndexOpen(true);
        region.current?.scrollIntoView({ block: "start" });
      }
    }
    followTopic();
    window.addEventListener("hashchange", followTopic);
    return () => window.removeEventListener("hashchange", followTopic);
  }, []);

  useEffect(() => {
    const strip = rail.current;
    const current = strip?.querySelector<HTMLButtonElement>('[aria-current="true"]');
    if (!strip || !current || indexOpen) return;
    const center = () => strip.scrollTo({
      left: current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2,
      behavior: reduced ? "instant" : "smooth"
    });
    center();
    const resize = new ResizeObserver(center);
    resize.observe(strip);
    return () => resize.disconnect();
  }, [position, collection, reduced, indexOpen]);

  function select(next: number, delta = next - position) {
    setDirection(Math.sign(delta));
    setPositions((prev) => ({ ...prev, [collection]: (next + books.length) % books.length }));
    setPreview(null);
    if (indexOpen) closeIndex();
  }
  function closeIndex() {
    setIndexOpen(false);
    toggle.current?.focus({ preventScroll: true });
  }
  function navigate(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (indexOpen) {
      if (event.key === "Escape") { event.preventDefault(); closeIndex(); }
      return;
    }
    const delta = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 :
      event.key === "Home" ? -position : event.key === "End" ? books.length - position - 1 : null;
    if (delta === null) return;
    event.preventDefault();
    select(position + delta, delta);
    // The copy and model are replaced on a turn. Keep the keyboard in the shelf.
    if ((event.target as Element).closest(".shelf-strip, .shelf-stage") && rail.current) {
      rail.current.querySelectorAll("button")[(position + delta + books.length) % books.length]?.focus({ preventScroll: true });
    }
  }

  const key = collection + book.id;
  return <section className="reading-list" ref={region} id="reading-list" aria-labelledby="reading-list-title"
    data-index={indexOpen} onKeyDown={navigate}>
    <AnimatePresence initial={false}>
      <motion.div className="shelf-scene" key={book.art} data-art={book.art} aria-hidden="true" style={{ backgroundImage: `url("${artwork(book.art)}")` }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.48 }} />
    </AnimatePresence>

    <header className="shelf-mast">
      <h2 id="reading-list-title"><span className="reading-ex-libris-mark" aria-hidden="true" />Reading list</h2>
      <div role="group" aria-label="Collection">
        {(["worldview", "columbia"] as const).map((name) =>
          <button key={name} type="button" aria-pressed={collection === name}
            onClick={() => { setCollection(name); setDirection(name === "worldview" ? -1 : 1); setInitialTopic(""); setPreview(null); }}>
            {name === "worldview" ? "Worldview" : "Columbia"}
          </button>)}
      </div>
      <button className="shelf-toggle" type="button" aria-expanded={indexOpen} ref={toggle}
        onClick={() => { setInitialTopic(""); setIndexOpen(!indexOpen); setPreview(null); }}>
        <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
          <path d={indexOpen ? "M2 2l12 12M2 14 14 2" : "M0 3h16M0 8h16M0 13h16"} />
        </svg>
        {indexOpen ? "Close" : "Index"}
      </button>
    </header>

    {indexOpen ? <BookIndex key={collection + initialTopic} books={books} selected={position}
      initialTopic={initialTopic} choose={select} /> : <>
      <div className="shelf-stage">
        <span role="status" className="sr-only">{book.title}{book.author && " by " + book.author}, {position + 1} of {books.length}</span>
        <motion.div className="shelf-copy" key={"text" + key} initial={reduced || !direction ? false : { opacity: 0.25, y: 8 }}
          animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease }}>
          <p className="shelf-meta">{number(position + 1)} / {books.length} <span /> {book.topic}</p>
          <h3 data-length={book.title.length > 41 ? "long" : book.title.length > 23 ? "medium" : "short"}>{book.title}</h3>
          {book.author && <p className="shelf-author">{book.author}</p>}
          <p className="shelf-description">{book.description}</p>
          {book.edition && <p className="shelf-edition">{book.edition}</p>}
          <a href={book.source} target="_blank" rel="noreferrer">
            {book.edition ? "View edition" : "About the book"} <span aria-hidden="true">↗</span>
          </a>
        </motion.div>
        <motion.div className="shelf-presentation" key={"book" + key}
          initial={reduced || !direction ? false : { opacity: 0.25, x: direction * 34, rotate: direction * 5, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, rotate: 0, scale: 1 }} transition={{ duration: 0.46, ease }}>
          <Turntable book={book} />
        </motion.div>
      </div>
      <div className="shelf-navigation">
        <button type="button" aria-label="Previous book" onClick={() => select(position - 1)}><Arrow back /></button>
        <div className="shelf-strip" role="group" aria-label="Books on this shelf. Use the arrow keys to browse." ref={rail}
          onMouseLeave={() => setPreview(null)} onScroll={() => setPreview(null)}>
          {books.map((entry, index) => <button type="button" key={entry.id} aria-label={entry.title}
            onMouseEnter={() => setPreview(index)}
            tabIndex={index === position ? 0 : -1} aria-current={index === position ? "true" : undefined}
            onClick={() => select(index)}>
            <span className="shelf-mini" aria-hidden="true"><Cover book={entry} miniature /></span>
          </button>)}
        </div>
        <button type="button" aria-label="Next book" onClick={() => select(position + 1)}><Arrow /></button>
        {preview !== null && preview !== position && <span className="shelf-preview" aria-hidden="true">{books[preview].title}</span>}
      </div>
    </>}
  </section>;
}
