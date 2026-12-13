import Image from "next/image";
import Link from "next/link";
import { NomosHarbor, NomosProductPreview, NomosRecordGallery } from "../components/NomosDetails";
import { ProjectFilm } from "../components/ProjectFilm";
import { person } from "../data/content";
import "./enrichment.css";

export const metadata = {
  title: "Nomos Orbital | Tsogt Enkhbat",
  description: "Nomos Orbital is a space infrastructure company connecting satellites, ground stations, and computing resources."
};

export default function NomosPage() {
  const site = person.social.nomos;
  return (
    <main className="nomos-site">
      <section id="thesis" className="nomos-hero">
        <ProjectFilm cover film={{
          src: "/paper-assets/nomos-reference/coast.mp4",
          poster: "/paper-assets/nomos-reference/coast.webp",
          caption: "The Pacific coast at night, seen from orbit. NASA."
        }} />
        <nav className="nomos-nav" aria-label="Nomos">
          <Link href="/">Todd Enkhbat</Link>
          <a href="#continuity">Imagery</a>
          <a href="#system">Infrastructure</a>
          <a href={site + "/docs"}>Docs</a>
        </nav>
        <div className="nomos-hero-copy">
          <h1><Image src="/paper-assets/orgs/nomos-clean.svg" width={76} height={76} alt="" priority /> Nomos Orbital</h1>
          <p>A space infrastructure company connecting satellites, ground stations, and computing resources.</p>
          <div className="nomos-links">
            <a href={site}>Visit Nomos Orbital</a>
            <a href={site + "/console"}>Run a request</a>
          </div>
        </div>
        <a className="nomos-credit" href="https://svs.gsfc.nasa.gov/30180/">Pacific coast, NASA</a>
      </section>

      <NomosHarbor />

      <section id="system" className="nomos-band nomos-infrastructure">
        <div>
          <h2>From orbit to the ground</h2>
          <p>When the archive has no recent image, the next question is when a satellite could collect one and send it back.</p>
          <div id="progress">
            <details open>
              <summary>Satellites</summary>
              <p>Nomos searches public catalogs for images that cover the requested area. Each result includes the acquisition time, source, and cloud cover.</p>
            </details>
            <details>
              <summary>Ground stations</summary>
              <p>Orbital calculations predict when a satellite will come within range of an antenna. The operator must confirm the observation and reserve the contact.</p>
            </details>
            <details>
              <summary>Compute</summary>
              <p>Astra can crop an archived scene locally. For larger jobs, Nomos compares transfer times to different processing locations. Cloud execution in the examples is simulated.</p>
            </details>
          </div>
          <div className="nomos-links">
            <a href={site + "/network"}>Network atlas</a>
            <a href={site + "/capabilities"}>Capabilities</a>
          </div>
        </div>
        <NomosProductPreview />
      </section>

      <section id="research" className="nomos-band nomos-history">
        <NomosRecordGallery />
        <div id="record">
          <h2>Voyager’s Golden Record</h2>
          <p>In 1977, each Voyager spacecraft left Earth carrying sounds and images on a copper record coated in gold. The grooves of that record inspired the Nomos mark.</p>
          <p>I founded Nomos Orbital after writing a 30-page study of space policy and technology at Columbia.</p>
          <div className="nomos-links">
            <a href={site + "/about"}>About the company</a>
            <a href="https://science.nasa.gov/gallery/the-making-of-the-voyager-golden-record/">NASA archive</a>
          </div>
        </div>
      </section>
      <footer id="contact" className="nomos-links">
        <Link href="/work">Portfolio</Link>
        <a href={site}>Nomos Orbital</a>
        <a href={"mailto:" + person.emails.academic}>{person.emails.academic}</a>
      </footer>
    </main>
  );
}
