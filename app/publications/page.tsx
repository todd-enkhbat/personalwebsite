"use client";

import { AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { LetterShell } from "../components/LetterShell";
import { publications } from "../data/content";
import { archiveUrl, contexts, dateline, entries, initialArchive, readArchive, years, type Archive } from "./archive";
import { PublicationReader } from "./PublicationReader";
import { PublicationSource } from "./PublicationSource";
import "./publications.css";

function ArchiveControls({ archive, count, update }: {
  archive: Archive;
  count: number;
  update: (values: Partial<Archive>) => void;
}) {
  return <>
    <header className="publications-header">
      <h1>Publications <i>&amp; lectures</i></h1>
      <div className="press-arrange">
        <span className="press-count" role="status">{count} {count === 1 ? "entry" : "entries"}</span>
        <label>
          <select aria-label="Filter by year" value={archive.year} onChange={event => update({ year: event.target.value })}>
            <option value="">All years</option>
            {years.map(year => <option key={year}>{year}</option>)}
          </select>
        </label>
        <label>
          <select aria-label="Sort by date" value={archive.oldest ? "oldest" : "newest"} onChange={event => update({ oldest: event.target.value === "oldest" })}>
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
          </select>
        </label>
      </div>
    </header>
    <div className="press-navigation">
      <div className="press-filters" role="group" aria-label="Filter by context">
        {(Object.keys(contexts) as Archive["context"][]).map(context =>
          <button key={context} type="button" aria-pressed={archive.context === context} onClick={() => update({ context })}>
            {contexts[context]}
          </button>
        )}
      </div>
      <div className="press-views" role="group" aria-label="Archive view">
        <button type="button" title="Editorial view" aria-label="Editorial view" aria-pressed={!archive.list} onClick={() => update({ list: false })}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 3h9v9H1zM1 16h9M13 4h6M13 10h6M13 16h6" /></svg>
          <span>Editorial</span>
        </button>
        <button type="button" title="List view" aria-label="List view" aria-pressed={archive.list} onClick={() => update({ list: true })}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M1 4h3m3 0h12M1 10h3m3 0h12M1 16h3m3 0h12" /></svg>
          <span>List</span>
        </button>
      </div>
    </div>
  </>;
}

export default function PublicationsPage() {
  const [archive, setArchive] = useState(initialArchive);
  const [selected, setSelected] = useState("");
  const visible = entries(archive);
  const index = visible.findIndex(piece => piece.id === selected);

  useEffect(() => {
    function restore() {
      const state = readArchive(new URLSearchParams(location.search));
      const id = location.hash.slice(1);
      const match = publications.find(piece => piece.id === id);
      // Existing shared #links should open even if a pasted filter excludes them.
      if (match && !entries(state).includes(match)) {
        state.context = "all";
        state.year = "";
      }
      setArchive(state);
      setSelected(match?.id ?? "");
    }
    restore();
    window.addEventListener("popstate", restore);
    window.addEventListener("hashchange", restore);
    return () => {
      window.removeEventListener("popstate", restore);
      window.removeEventListener("hashchange", restore);
    };
  }, []);

  function update(values: Partial<Archive>) {
    const next = { ...archive, ...values };
    history.replaceState(null, "", archiveUrl(next));
    setArchive(next);
  }

  function open(id: string) {
    const url = archiveUrl(archive, id);
    if (selected) history.replaceState({ fromArchive: history.state?.fromArchive }, "", url);
    else history.pushState({ fromArchive: true }, "", url);
    setSelected(id);
  }

  function close() {
    if (history.state?.fromArchive) history.back();
    else {
      history.replaceState(null, "", archiveUrl(archive));
      setSelected("");
    }
  }

  return <LetterShell headerStamp="publications">
    <main className="publications-page">
      <ArchiveControls archive={archive} count={visible.length} update={update} />
      {visible.length ? (
        <ul className={archive.list ? "press-list" : "press-editorial"} aria-label="Publications and lectures">
          {visible.map((piece, i) => {
            // Short selections get a single feature or a pair of equal stories.
            const feature = !archive.list && (i === 0 || visible.length === 2);
            const row = archive.list || i >= 4;
            return <li key={piece.id} className={feature ? "press-feature" : row ? "press-row" : "press-brief"}>
              <article className="press-story" data-piece={piece.id}>
                {!archive.list && <span className="press-preview">
                  <Image src={piece.previewImage ?? piece.image} alt="" fill priority={feature}
                    sizes={feature ? "(max-width: 850px) 90vw, (max-width: 1440px) 48vw, 660px" : "(max-width: 600px) 28vw, 200px"} />
                </span>}
                <h2>
                  <a className="press-entry" href={`#${piece.id}`} aria-haspopup="dialog" onClick={event => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    event.preventDefault();
                    open(piece.id);
                  }}>{piece.title}</a>
                </h2>
                <p>{piece.summary}</p>
                <div className="press-meta">
                  <PublicationSource venue={piece.venue} />
                  <span className="press-dateline">
                    {piece.format}
                    <time dateTime={piece.date}>{dateline(piece)}</time>
                  </span>
                </div>
                {archive.list && <svg className="press-open" viewBox="0 0 22 22" aria-hidden="true"><path d="M1 11H20M13 4l7 7-7 7" /></svg>}
              </article>
            </li>;
          })}
        </ul>
      ) : (
        <div className="press-empty">
          <p>{publications.length ? "No entries match these filters." : "Publications will appear here as they are added."}</p>
          {publications.length > 0 && <button type="button" onClick={() => update({ context: "all", year: "" })}>Show all entries</button>}
        </div>
      )}
      <AnimatePresence>
        {index >= 0 && <PublicationReader pieces={visible} index={index} onChange={open} onClose={close} />}
      </AnimatePresence>
    </main>
  </LetterShell>;
}
