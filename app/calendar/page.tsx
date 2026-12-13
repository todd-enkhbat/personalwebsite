import Image from "next/image";
import { GoogleSchedulingButton } from "../components/GoogleSchedulingButton";
import { LetterShell } from "../components/LetterShell";
import { calendarPhotos, meetInvite, pastItinerary } from "../data/content";

export default function CalendarPage() {
  return (
    <LetterShell>
      <main>
        <header className="calendar-top">
          <div className="calendar-top__intro">
            <h1>Calendar</h1>
            <p className="body-copy">{meetInvite.body}</p>
          </div>
          <a href={meetInvite.ctaHref} className="meet-button" target="_blank" rel="noreferrer">
            <span className="meet-button__label">{meetInvite.cta}</span>
            <span className="meet-button__arrow" aria-hidden>→</span>
          </a>
        </header>

        <section className="calendar-gallery calendar-photos" aria-label="New York">
          <div className="calendar-gallery__row">
            {calendarPhotos.map((photo) => (
              <figure
                key={photo.src}
                className={`calendar-gallery__frame${photo.wide ? " calendar-gallery__frame--wide" : ""}`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.wide ? 640 : 480}
                  height={photo.wide ? 480 : 640}
                  className="calendar-gallery__image"
                  unoptimized
                />
              </figure>
            ))}
          </div>
        </section>

        <section className="calendar-schedule" aria-label="Schedule time">
          <p className="body-copy">Prefer a call? Pick a time on my calendar.</p>
          <GoogleSchedulingButton label="Book an appointment" />
        </section>
        <details className="past-itinerary">
          <summary>Past travel plans</summary>
          <ol>
            {pastItinerary.map(place => (
              <li key={place.title}>
                <span>{place.dates}</span>
                <p>{place.title}</p>
                {place.href && <a href={place.href} target="_blank" rel="noreferrer">{place.event}</a>}
              </li>
            ))}
          </ol>
        </details>
      </main>
    </LetterShell>
  );
}
