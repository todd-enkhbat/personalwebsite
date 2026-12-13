"use client";

import Image from "next/image";
import Link from "next/link";
import modelPreviewAssets from "../data/modelPreviewAssets.json";
import { projectPath, type ProjectStory } from "../data/projectStories";
import { projectExhibits } from "../data/projectExhibits";
import { OrganizationMarks } from "./OrganizationMarks";

export function PortfolioCard({ story, onOpen, index }: { story: ProjectStory; onOpen: () => void; index: number }) {
  const exhibit = projectExhibits[story.id];
  return (
    <article className={`exhibit exhibit--${story.id}`}>
      <Link
        className="exhibit-open"
        href={projectPath(story.id)}
        prefetch={false}
        onNavigate={event => { event.preventDefault(); onOpen(); }}
        aria-haspopup="dialog"
        aria-label={`Explore ${story.id === "ares" ? "ARES · " : ""}${story.title}`}
      >
        <span className="exhibit-stage">
          <span className="exhibit-frame">
            <Image quality={90} className="exhibit-hero" src={`/paper-assets/${exhibit.hero}`} alt={exhibit.heroAlt} fill
              sizes="(max-width: 540px) 92vw, (max-width: 980px) 46vw, 320px" priority={index < 4}
              style={{ objectPosition: exhibit.position || "center" }} />
            {exhibit.heroCredit && <span className="exhibit-image-credit">{exhibit.heroCredit}</span>}
          </span>
          {exhibit.artifact && <span className="exhibit-artifact" aria-hidden="true">
            <Image quality={90} src={modelPreviewAssets[exhibit.artifact]} alt="" width={768} height={768}
              sizes="(max-width: 540px) 60vw, (max-width: 980px) 30vw, 230px" />
          </span>}
        </span>
        <span className="exhibit-heading">
          {exhibit.marks.length > 0 && <OrganizationMarks marks={exhibit.marks} />}
          {story.id === "cfa" ? "Exoplanet research" : story.shortTitle || story.title}
        </span>
        <span className="exhibit-description">{exhibit.description}</span>
        <span className="exhibit-meta">
          <span>{story.role.split(" · ")[0]}</span>
          <span>{story.year.split(" · ")[0]}</span>
        </span>
      </Link>
    </article>
  );
}
