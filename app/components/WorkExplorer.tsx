"use client";

import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { projectOrder, projectStories, type ProjectStory } from "../data/projectStories";
import { ProjectDossier } from "./ProjectDossier";
import { PortfolioCard } from "./PortfolioCard";

type Filter = "All work" | ProjectStory["category"];
const filters: Filter[] = ["All work", "Space", "Business", "Science", "Culture"];

function ProjectDialog({ id, order, onClose, onChange }: {
  id: string;
  order: string[];
  onClose: () => void;
  onChange: (id: string) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const present = useIsPresent();
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    return () => element.close();
  }, []);

  useLayoutEffect(() => {
    const element = dialog.current!;
    element.scrollTop = 0;
    element.querySelector<HTMLElement>(".reader-close")?.focus({ preventScroll: true });
  }, [id]);

  return (
    <motion.dialog
      ref={dialog}
      className="project-dialog"
      data-leaving={!present}
      aria-labelledby={`project-title-${id}`}
      initial={reduced ? { opacity: 0 } : { x: "100%" }}
      animate={{ opacity: 1, x: "0%" }}
      transition={{ duration: reduced ? 0.12 : 0.46, ease: [0.22, 1, 0.36, 1] }}
      exit={reduced ? { opacity: 0 } : { x: "100%", transition: { duration: 0.26, ease: [0.5, 0, 0.8, 0.4] } }}
      onCancel={event => {
        if (event.target !== event.currentTarget) return;
        event.preventDefault();
        if (present) onClose();
      }}
      onClick={event => {
        if (present && event.target === event.currentTarget && event.clientX < event.currentTarget.getBoundingClientRect().left) onClose();
      }}
    >
      <ProjectDossier key={id} story={projectStories[id]} order={order} onChange={onChange} onClose={onClose} />
    </motion.dialog>
  );
}

export function WorkExplorer() {
  const [filter, setFilter] = useState<Filter>("All work");
  const [selected, setSelected] = useState<string | null>(null);
  const visible = projectOrder.filter(id => filter === "All work" || projectStories[id].category === filter);

  // One history entry per visit to the reader. Browsing within it keeps Back
  // pointed at the same collection, including its filter and scroll position.
  useEffect(() => {
    function restore() {
      const params = new URLSearchParams(location.search);
      const category = filters.find(item => item.toLowerCase() === params.get("category")) ?? "All work";
      const id = params.get("project");
      setFilter(category);
      setSelected(id && projectOrder.includes(id) &&
        (category === "All work" || projectStories[id].category === category) ? id : null);
    }
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);

  function changeFilter(item: Filter) {
    const url = new URL(location.href);
    if (item === "All work") url.searchParams.delete("category");
    else url.searchParams.set("category", item.toLowerCase());
    history.replaceState(null, "", url);
    setFilter(item);
  }

  function open(id: string) {
    const url = new URL(location.href);
    url.searchParams.set("project", id);
    if (selected) history.replaceState({ fromCollection: history.state?.fromCollection }, "", url);
    else history.pushState({ fromCollection: true }, "", url);
    setSelected(id);
  }

  function close() {
    if (history.state?.fromCollection) {
      history.back();
    } else {
      const url = new URL(location.href);
      url.searchParams.delete("project");
      history.replaceState(null, "", url);
      setSelected(null);
    }
  }

  return (
    <main className="portfolio-collection">
      <header className="collection-intro">
        <h1>Portfolio</h1>
        <div className="collection-biography">
          <p>I won an international piano Grand Prix at <strong>7</strong>, started my first business at <strong>12</strong>, and reached <strong>$1 million in revenue by 17</strong>. After <strong>five years in the space industry</strong>, my focus is now <a href="/nomos" target="_blank" rel="noopener noreferrer">Nomos ↗</a>.</p>
        </div>
      </header>
      <div className="collection-navigation">
        <div className="collection-filters" role="group" aria-label="Filter projects">
          {filters.map(item => <button key={item} aria-pressed={filter === item} onClick={() => changeFilter(item)}>{item}</button>)}
        </div>
        <span className="collection-hint" aria-live="polite">{visible.length} experiences</span>
      </div>
      <div className="exhibit-grid">
        {visible.map((id, index) => (
          <PortfolioCard key={id} story={projectStories[id]} index={index} onOpen={() => open(id)} />
        ))}
      </div>
      <AnimatePresence>
        {selected && <ProjectDialog id={selected} order={visible} onChange={open} onClose={close} />}
      </AnimatePresence>
    </main>
  );
}
