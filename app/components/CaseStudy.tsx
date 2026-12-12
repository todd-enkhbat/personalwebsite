import { LetterShell } from "./LetterShell";
import { ProjectDossier } from "./ProjectDossier";
import { projectStories } from "../data/projectStories";

export function CaseStudy({ id }: { id: string }) {
  return (
    <LetterShell headerStamp="portfolio">
      <main className="portfolio-project-page">
        <ProjectDossier story={projectStories[id]} />
      </main>
    </LetterShell>
  );
}
