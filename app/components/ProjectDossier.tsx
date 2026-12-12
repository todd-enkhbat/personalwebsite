"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { projectOrder, projectPath, projectStories, type ProjectStory } from "../data/projectStories";
import { projectExhibits } from "../data/projectExhibits";
import { projectContributions } from "../data/projectContributions";
import { projectChapters } from "../data/projectMedia";
import { OrganizationMarks } from "./OrganizationMarks";
import { LaunchFilm, ProjectFilm } from "./ProjectFilm";
import { ProjectPhoto } from "./ProjectPhoto";
import { YCBacking } from "./YCBacking";

function ProjectSequence({ sequence, Heading }: { sequence: NonNullable<ProjectStory['sequence']>; Heading: "h3" | "h4" }) {
  const [active, setActive] = useState(0);
  const panel = useId();
  return <div className="dossier-sequence" aria-label={sequence.title}>
    <Heading>{sequence.title}</Heading>
    <div className="sequence-steps" role="group" aria-label="Explore the workflow">
      {sequence.steps.map((step, index) => (
        <button type="button" key={step.title} aria-pressed={index === active} aria-controls={panel} onClick={() => setActive(index)}>
          {step.title}
        </button>
      ))}
    </div>
    <p id={panel} className="sequence-detail" aria-live="polite">{sequence.steps[active].text}</p>
  </div>;
}

function ProjectWebsiteTour({ website, Heading }: { website: NonNullable<ProjectStory['website']>; Heading: "h3" | "h4" }) {
  const [active, setActive] = useState(0);
  const panel = useId();
  const views = website.views;
  if (!views?.length) return null;
  const view = views[active];
  return <div className="dossier-website-tour">
    <div className="website-tour-header">
      <Heading>The {website.label} platform</Heading>
      <a href={view.href} target="_blank" rel="noopener noreferrer">Explore live ↗</a>
    </div>
    <div className="website-tour-controls" role="group" aria-label={`Choose a ${website.label} website view`}>
      {views.map((item, index) => (
        <button type="button" key={item.title} aria-pressed={index === active} aria-controls={panel} onClick={() => setActive(index)}>
          {item.title}
        </button>
      ))}
    </div>
    <div id={panel}>
      <ProjectPhoto key={view.image.src} image={view.image} />
      <p className="website-tour-description" aria-live="polite">{view.description}</p>
    </div>
  </div>;
}

function ProjectDocument({ href }: { href: string }) {
  const [open, setOpen] = useState(false);
  return <details className="dossier-document" onToggle={event => setOpen(event.currentTarget.open)}>
    <summary>Read the T-REX mission proposal</summary>
    <p><a href={href} target="_blank" rel="noopener noreferrer">Open the original PDF ↗</a></p>
    {open ? <iframe src={href} title="T-REX January 2026 mission proposal" loading="lazy" /> : null}
  </details>;
}


type ReaderProps = {
  story: ProjectStory;
  order?: string[];
  onClose?: () => void;
  onChange?: (id: string) => void;
};

function Arrow({ back = false }: { back?: boolean }) {
  return <svg className="reader-arrow" viewBox="0 0 24 20" aria-hidden="true">
    <path d={back ? "M22 10H2m8 8-8-8 8-8" : "M2 10h20m-8-8 8 8-8 8"} />
  </svg>;
}

function numberOf(index: number) {
  return String(index + 1).padStart(2, "0");
}

// The standalone page scrolls the document. In the collection the native
// dialog scrolls instead. In either case the column and the story share a scrollbar.
function useChapterIndex() {
  const article = useRef<HTMLElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reader = article.current!;
    const dialog = reader.closest("dialog");
    const scroller = dialog ?? window;
    const sections = Array.from(reader.querySelectorAll<HTMLElement>("[data-chapter]"));
    let frame = 0;
    function measure() {
      frame = 0;
      const height = dialog?.clientHeight ?? window.innerHeight;
      const bounds = reader.getBoundingClientRect();
      const fraction = Math.min(1, Math.max(0, -bounds.top / Math.max(1, bounds.height - height)));
      let current = 0;
      sections.forEach((section, i) => {
        if (section.getBoundingClientRect().top < height * 0.3) current = i;
      });
      setActive(fraction >= 0.998 ? sections.length - 1 : current);
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    const observer = new ResizeObserver(schedule);
    observer.observe(reader);
    scroller.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      scroller.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
    };
  }, []);

  function jump(index: number, animate = false) {
    const reader = article.current!;
    const target = reader.querySelectorAll<HTMLElement>("[data-chapter]")[index];
    if (!target) return;
    const smooth = animate && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dialog = reader.closest("dialog");
    const scroller = dialog ?? window;
    const top = index === 0 ? reader : target;
    const bar = reader.querySelector<HTMLElement>(".reader-bar")!;
    const compact = bar.querySelector<HTMLElement>(".reader-jump")?.offsetHeight;
    const offset = index > 0 && compact ? bar.offsetHeight : 0;
    scroller.scrollBy({ top: top.getBoundingClientRect().top - offset, behavior: smooth ? "smooth" : "instant" });
    if (!animate) target.focus({ preventScroll: true });
  }

  return { article, progress, active, jump };
}

function ProjectCover({ story }: { story: ProjectStory }) {
  const exhibit = projectExhibits[story.id];
  const image = { src: `/paper-assets/${exhibit.hero}`, alt: exhibit.heroAlt, caption: exhibit.heroCredit ?? "" };
  const film = story.chapters.some(chapter => chapter.film) ? undefined : story.film;
  return (
    <div className={`reader-cover${film?.portrait ? " reader-cover--pair" : ""}`}>
      {film ? <ProjectFilm film={film} cover /> : <ProjectPhoto image={image} priority />}
      {film?.portrait && <ProjectPhoto image={story.images[0]} priority />}
    </div>
  );
}

function ProjectNotes({ story }: { story: ProjectStory }) {
  const contribution = projectContributions[story.id];
  const { sources } = projectExhibits[story.id];
  return (
    <div className="reader-notes">
      <p>{story.status}</p>
      {story.id === "thrive" && <YCBacking linked />}
      <dl className="reader-facts">
        {contribution?.deliverables.map(item => <div key={item.title}>
          <dt>{item.title}</dt><dd>{item.description}</dd>
        </div>)}
        <div><dt>Skills</dt><dd>{story.skills.join(", ")}</dd></div>
      </dl>
      {sources.length > 0 && (
        <details className="dossier-sources">
          <summary>Sources & further reading</summary>
          <div>{sources.map(source => (
            <a key={source.href} href={source.href} target="_blank" rel="noopener noreferrer" title={source.supports}>
              {source.label} ↗
            </a>
          ))}</div>
        </details>
      )}
    </div>
  );
}

export function ProjectDossier({ story, order = projectOrder, onClose, onChange }: ReaderProps) {
  const { article, progress, active, jump } = useChapterIndex();
  const index = order.indexOf(story.id);
  const previous = projectStories[order[(index + order.length - 1) % order.length]];
  const next = projectStories[order[(index + 1) % order.length]];
  const exhibit = projectExhibits[story.id];
  const chapters = projectChapters(story);
  const contents = ["Overview", ...chapters.map(item => item.label), "Project notes"];
  const Heading = onClose ? "h2" : "h1";
  const ChapterHeading = onClose ? "h3" : "h2";
  const Subheading = onClose ? "h4" : "h3";
  const links = story.links.filter((link, i, all) => all.findIndex(item => item.href === link.href) === i);
  const proposal = story.id === "trex" ? links.find(link => link.href.endsWith(".pdf")) : undefined;
  const navigate = (id: string) => onChange ? (event: { preventDefault: () => void }) => {
    event.preventDefault();
    onChange(id);
  } : undefined;

  return (
    <article ref={article} className="project-dossier" data-project={story.id}>
      <header className="reader-index">
        <div className="reader-bar">
          <span className="reader-position">{numberOf(index)} / {order.length} <span>{story.category}</span></span>
          {onChange && (
            <label className="reader-jump reader-switch">
              <span>{numberOf(index)} / {order.length}</span>
              <svg viewBox="0 0 14 8" aria-hidden="true"><path d="m1 1 6 6 6-6" /></svg>
              <select aria-label="Switch project" value={story.id} onChange={event => onChange(event.target.value)}>
                {order.map((id, i) => <option key={id} value={id}>{numberOf(i)} · {projectStories[id].shortTitle || projectStories[id].title}</option>)}
              </select>
            </label>
          )}
          <label className="reader-jump">
            <span>{contents[active]}</span>
            <svg viewBox="0 0 14 8" aria-hidden="true"><path d="m1 1 6 6 6-6" /></svg>
            <select aria-label="Jump to chapter" value={active} onChange={event => jump(Number(event.target.value))}>
              {contents.map((title, i) => <option key={title} value={i}>{numberOf(i)} · {title}</option>)}
            </select>
          </label>
          {onClose ? (
            <button type="button" className="reader-close" aria-label="Close project and return to portfolio" onClick={onClose}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M4 20 20 4" /></svg>
            </button>
          ) : <Link href="/work" className="reader-close"><Arrow back /> Portfolio</Link>}
          <span ref={progress} className="reader-progress" aria-hidden="true" />
        </div>
        <div className="reader-identity">
          <div className="dossier-title">
            <OrganizationMarks marks={exhibit.marks} />
            <Heading id={`project-title-${story.id}`}>{story.id === "ares" ? "ARES" : story.title}</Heading>
          </div>
          <p className="dossier-lead">{story.lead}</p>
          <div className="reader-role">
            <span>{story.role}</span>
            <span>{story.year}</span>
          </div>
        </div>
        <nav className="reader-contents" aria-label="Chapters">
          {contents.map((title, i) => (
            <button key={title} aria-current={active === i ? "location" : undefined} onClick={event => jump(i, event.detail > 0)}>
              <span>{numberOf(i)}</span>{title}
              <Arrow />
            </button>
          ))}
        </nav>
        <nav className="reader-turn" aria-label="Project navigation">
          <Link href={projectPath(previous.id)} prefetch={false} onNavigate={navigate(previous.id)} aria-label={`Previous project, ${previous.title}`}>
            <Arrow back /> Previous
          </Link>
          <Link href={projectPath(next.id)} prefetch={false} onNavigate={navigate(next.id)} aria-label={`Next project, ${next.title}`}>
            Next <Arrow />
          </Link>
        </nav>
      </header>

      <div className="reader-pages">
        <section data-chapter="" tabIndex={-1} className="reader-opening">
          <ProjectCover story={story} />
          <div className="reader-text">
            <ChapterHeading>{story.headline}</ChapterHeading>
            <p>{story.introduction}</p>
            {links.length > 0 && (
              <div className="dossier-links">
                {links.map(link => (
                  <a key={link.href} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}>{link.label} ↗</a>
                ))}
              </div>
            )}
          </div>
          {story.metrics.length > 0 && (
            <dl className="dossier-metrics">
              {story.metrics.map(metric => (
                <div key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd>{metric.value}</dd>
                  {metric.context && <dd>{metric.context}</dd>}
                </div>
              ))}
            </dl>
          )}
        </section>

        {chapters.map(({ chapter, images, index: chapterIndex, pair }, i) => {
          const film = chapter.film && story.film;
          const [first, ...rest] = images;
          return (
            <section key={chapter.title} data-chapter="" tabIndex={-1} className="reader-chapter">
              {film && <ProjectFilm film={film} />}
              <div className="reader-text">
                <ChapterHeading>{chapter.title}</ChapterHeading>
                <p>{chapter.paragraphs[0]}</p>
              </div>
              {first && !pair && <ProjectPhoto image={first} />}
              {chapter.paragraphs.length > 1 && (
                <div className="reader-text">
                  {chapter.paragraphs.slice(1).map(paragraph => <p key={paragraph}>{paragraph}</p>)}
                </div>
              )}
              {pair ? <div className="reader-pair">
                {images.map(image => <ProjectPhoto key={image.src} image={image} />)}
              </div> : rest.map(image => <ProjectPhoto key={image.src} image={image} />)}
              {story.id === "hur" && chapterIndex === 1 && story.website && <ProjectWebsiteTour website={story.website} Heading={Subheading} />}
              {story.id === "ondo" && chapterIndex === 1 && <LaunchFilm />}
              {proposal && chapterIndex === 1 && <ProjectDocument href={proposal.href} />}
              {i === 0 && story.sequence && <ProjectSequence sequence={story.sequence} Heading={Subheading} />}
            </section>
          );
        })}

        <section data-chapter="" tabIndex={-1} className="reader-chapter">
          <div className="reader-text">
            <ChapterHeading>Project notes</ChapterHeading>
            <ProjectNotes story={story} />
            {onClose && <Link className="reader-permalink" href={projectPath(story.id)} prefetch={false}>Open project page ↗</Link>}
          </div>
        </section>
        <Link className="reader-next" href={projectPath(next.id)} prefetch={false} onNavigate={navigate(next.id)}>
          <Image src={`/paper-assets/${projectExhibits[next.id].hero}`} alt="" width={144} height={108} sizes="120px" />
          <span><small>Next project</small>{next.shortTitle || next.title}</span>
          <Arrow />
        </Link>
      </div>
    </article>
  );
}
