"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import css from "./Home.module.css";

/**
 * The hero film. The still photo under it is what the page paints first; the film is fetched only after
 * the page has loaded, in a small size for phones, and never for people who ask for less motion or data.
 */
export default function HeroFilm() {
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string>();
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const saveData = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    if (saveData || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stop = new AbortController();
    let url = "";
    // The host answers without byte ranges, which Safari needs to play a video file, so it plays from memory.
    const start = () =>
      fetch(innerWidth < 760 ? "/marketing/home-film-small.mp4" : "/marketing/home-film.mp4", { signal: stop.signal })
        .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
        .then((film) => setSrc((url = URL.createObjectURL(film))))
        .catch(() => {}); // the photo stays
    const end = () => {
      stop.abort();
      removeEventListener("load", start);
      if (url) URL.revokeObjectURL(url);
    };
    if (document.readyState === "complete") {
      start();
    } else addEventListener("load", start, { once: true });
    return end;
  }, []);

  useEffect(() => {
    if (src) ref.current?.play().catch(() => {});
  }, [src]);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  };

  return (
    <>
      <video ref={ref} src={src} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} data-ready={ready || undefined} onPlaying={() => { setReady(true); setPaused(false); }} onPause={() => setPaused(true)} />
      {ready && (
        <button type="button" className={css.filmButton} onClick={toggle} aria-label={paused ? "Play background video" : "Pause background video"}>
          {paused ? <Play size={18} aria-hidden="true" /> : <Pause size={18} aria-hidden="true" />}
        </button>
      )}
    </>
  );
}
