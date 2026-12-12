"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { ProjectStory } from "../data/projectStories";

type Film = NonNullable<ProjectStory["film"]>;

export function ProjectFilm({ film, cover = false }: { film: Film; cover?: boolean }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const player = video.current;
    if (!player || failed) return;
    setCanExpand(document.fullscreenEnabled);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    const update = () => {
      if (!visible || document.hidden || reduced.matches) {
        player.pause();
      } else if (!userPaused.current) {
        player.play().catch(() => { /* Autoplay can be blocked. Keep the play button available. */ });
      }
    };
    function fullscreen() {
      if (video.current) {
        video.current.controls = document.fullscreenElement === video.current;
        userPaused.current = video.current.paused;
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.25;
      update();
    }, { threshold: 0.25 });
    observer.observe(player);
    player.addEventListener("fullscreenchange", fullscreen);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      player.removeEventListener("fullscreenchange", fullscreen);
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
      player.pause();
    };
  }, [failed]);

  function toggle() {
    const player = video.current;
    if (!player) return;
    userPaused.current = !player.paused;
    if (player.paused) player.play().catch(() => setFailed(true));
    else player.pause();
  }

  const width = film.portrait ? 720 : 1120;
  const height = film.portrait ? 1280 : 630;
  return (
    <figure className="project-film">
      <div className="film-frame">
        {failed ? <Image src={film.poster} width={width} height={height} sizes="(max-width: 800px) 100vw, 60vw" alt={film.caption} /> : (
          <>
            <video ref={video} width={width} height={height} muted playsInline loop preload="none"
              src={film.src} poster={film.poster} aria-label={film.caption} onError={() => setFailed(true)}
              onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
            <button className="film-toggle" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"}>
              <svg aria-hidden="true" viewBox="0 0 20 20">
                <path d={playing ? "M5 3h3v14H5zM12 3h3v14h-3z" : "M5 3v14l12-7z"} />
              </svg>
            </button>
            {canExpand && (
              <button className="film-expand" aria-label="View video full screen"
                onClick={() => video.current?.requestFullscreen().catch(() => setCanExpand(false))}>
                <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 8V3h5m4 0h5v5M3 12v5h5m4 0h5v-5" /></svg>
              </button>
            )}
          </>
        )}
      </div>
      {(!cover || failed) && <figcaption>{film.caption} {failed && <a href={film.src}>Open video ↗</a>}</figcaption>}
    </figure>
  );
}

// Company launch footage is optional. No third-party player loads on entry.
export function LaunchFilm() {
  const [open, setOpen] = useState(false);
  return (
    <figure className="launch-film">
      {open ? (
        <iframe title="ONDO Space launch footage" src="https://www.youtube-nocookie.com/embed/XYtd6zP3DHQ?autoplay=1"
          allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen />
      ) : (
        <button onClick={() => setOpen(true)}>
          <Image src="/paper-assets/pub-ondo-satellite.jpg" alt="" fill sizes="(max-width: 800px) 100vw, 56vw" />
          <span><svg aria-hidden="true" viewBox="0 0 20 20"><path d="M5 3v14l12-7z" /></svg>Watch the launch</span>
        </button>
      )}
      <figcaption>ONDO Space launch footage · <a href="https://youtu.be/XYtd6zP3DHQ" target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a></figcaption>
    </figure>
  );
}
