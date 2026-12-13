import Image from "next/image";
import "./home.css";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { etymologies } from "./data/etymologies";
import { HomeIntro } from "./components/HomeIntro";
import { BackgroundDialog } from "./components/BackgroundDialog";
import Link from "next/link";
import type { ReactNode } from "react";
import { LetterShell } from "./components/LetterShell";
import { linkedReferences, person, trainings, type LinkItem } from "./data/content";

function linkifyText(text: string, links: LinkItem[]): ReactNode[] {
  const sorted = [...links].sort((a, b) => b.label.length - a.label.length);
  const pattern = sorted
    .map((item) => item.label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
    .join("|");

  if (!pattern) return [text];

  const regex = new RegExp(`(${pattern})`, "g");
  const parts = text.split(regex);
  const byLabel = new Map(sorted.map((item) => [item.label, item]));

  return parts.map((part, index) => {
    const link = byLabel.get(part);
    if (!link) return <span key={`t-${index}`}>{part}</span>;

    return (
      <a
        key={`l-${index}-${link.label}`}
        href={link.href}
        className="inline-ref"
        target="_blank"
        rel="noreferrer"
      >
        {link.label}
      </a>
    );
  });
}

export default async function MainPage() {
  // The background document uses Markdown headings followed by plain paragraphs.
  const background = await readFile(path.join(process.cwd(), "public/background.md"), "utf8");
  const backgroundSections = background.split(/^## /m).filter(Boolean).map((section) => {
    const [heading, ...body] = section.trim().split("\n");
    return { heading, body: body.join("\n").trim() };
  });

  return (
    <HomeIntro><LetterShell>
      <main className="main-split">
        <div className="main-copy">
          <h1 className="headline-inline">
            {person.opener}{" "}
            <Link href={person.social.nomos} className="accent-link">
              {person.openerEmphasis}
            </Link>{person.openerTail}
          </h1>
          <p className="body-copy">
            {linkifyText(person.letter, linkedReferences)}
          </p>
          <p className="body-copy">{person.business}</p>
          <p className="body-copy">{person.researchInterests}</p>
          <BackgroundDialog>
            <div className="background-markdown">
              <section>
                <h3>Influences</h3>
                <p>{linkifyText("I keep coming back to Brendan McCord’s idea of a philosopher founder, someone in the tradition of Benjamin Franklin.", linkedReferences)}</p>
              </section>
              {backgroundSections.map(({ heading, body }) => (
                <section key={heading}>
                  <h3>{heading}</h3>
                  <p>{body}</p>
                </section>
              ))}
            </div>
          </BackgroundDialog>
        </div>

        <div className="portrait-stack">
          <div className="portrait-stack__statue">
            <Image
              src="/paper-assets/main-statue.png"
              alt=""
              width={332}
              height={430}
              priority
              unoptimized
            />
          </div>
          <div className="portrait-stack__person">
            <Image
              src="/paper-assets/portrait-suit.png"
              alt={`${person.formalName} portrait`}
              width={279}
              height={332}
              priority
              unoptimized
            />
          </div>
        </div>
      </main>

      <section className="trainings" aria-label="Studies">
        <div className="trainings-columns">
          {trainings.map((column) => (
            <article key={column.id} className="training-column">
              <header className="training-header">
                <h2>{column.title}</h2>
              </header>
              <div className="training-body">
                <div className="training-icon">
                  <Image
                    src={column.image}
                    alt=""
                    width={168}
                    height={240}
                    unoptimized
                  />
                </div>
                <div className="training-copy">
                  <h3>{column.subtitle}</h3>
                  <p>{column.body}</p>
                </div>
              </div>
              {column.id === "philosophy" && (
                <details className="etymology-list">
                  <summary>Etymologies</summary>
                  <dl>
                    {etymologies.map((entry) => (
                      <div className="etymology-entry" key={entry.word}>
                        <dt>{entry.word} <span>{entry.language}</span></dt>
                        <dd>
                          <p className="etymology-entry__root">{entry.root}</p>
                          <p className="etymology-entry__meaning">{entry.meaning}</p>
                          <p>{entry.history}</p>
                          <a href={entry.source} target="_blank" rel="noreferrer">Source ↗</a>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </details>
              )}
              {column.id === "physics" && (
                <Link href="/philosophy-physics" className="training-page-link">
                  Explore the entropy experiments
                </Link>
              )}
            </article>
          ))}
        </div>
      </section>
    </LetterShell></HomeIntro>
  );
}
