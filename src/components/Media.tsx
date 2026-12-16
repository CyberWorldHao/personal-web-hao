"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import manifest from "@/data/media.generated.json";
import { ui } from "@/data/ui";
import styles from "./Media.module.css";

export type MediaSlot = {
  src?: string;
  alt: string;
  label?: string;
  kind?: "image" | "video";
  poster?: string;
  position?: string;
  ratio?: string;
};

type MediaProps = {
  media?: MediaSlot;
  className?: string;
  sizes?: string;
  priority?: boolean;
};

const files: Record<string, { hash?: string; widths?: number[] }> = manifest;

function asset(src?: string) {
  if (!src?.trim()) return;
  if (/^(https?:\/\/|data:|blob:)/i.test(src)) return { src };
  const file = files[src.split(/[?#]/)[0]];
  if (!file) return;
  if (!file.widths || !file.hash) return { src };
  const url = (width: number) => `/generated-media/${file.hash}-${width}.webp`;
  return {
    src: url(file.widths.find((w) => w >= 1280) ?? file.widths[file.widths.length - 1]),
    srcSet: file.widths.map((width) => `${url(width)} ${width}w`).join(", "),
  };
}

function PlaybackIcon({ playing }: { playing: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d={playing ? "M6 4h4v16H6zm8 0h4v16h-4z" : "M6 3v18l15-9z"} />
    </svg>
  );
}

function Film({ media, src, onError }: { media: MediaSlot; src: string; onError: () => void }) {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current!;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & {
      connection?: EventTarget & { saveData?: boolean };
    }).connection;
    let visible = false;
    function update() {
      if (!visible || document.hidden || userPaused.current || motion.matches || connection?.saveData) {
        element.pause();
      } else {
        // Autoplay may be blocked. The manual control stays available.
        void element.play().catch(() => {});
      }
    }
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          visible = entry.isIntersecting;
          update();
        })
      : undefined;
    observer?.observe(element);
    motion.addEventListener("change", update);
    connection?.addEventListener("change", update);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer?.disconnect();
      motion.removeEventListener("change", update);
      connection?.removeEventListener("change", update);
      document.removeEventListener("visibilitychange", update);
      element.pause();
    };
  }, []);

  function toggle() {
    const element = video.current!;
    userPaused.current = !element.paused;
    if (element.paused) void element.play().catch(onError);
    else element.pause();
  }

  return (
    <>
      <video
        className={styles.content}
        ref={video}
        src={src}
        poster={asset(media.poster)?.src ?? ui.videoPoster}
        style={{ objectPosition: media.position }}
        aria-label={media.alt || undefined}
        aria-hidden={!media.alt}
        muted
        playsInline
        loop
        preload="metadata"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={onError}
      />
      <button type="button" className={styles.control} onClick={toggle} aria-label={playing ? ui.pause : ui.play}>
        <PlaybackIcon playing={playing} />
      </button>
    </>
  );
}

function Contents({ media, priority, sizes = "100vw", className = "" }: MediaProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const source = asset(media?.src);
  const video = media?.kind === "video";
  const ratio = media?.ratio ?? (video ? "16/9" : "4/3");
  let content;
  if (!media || !source || failed) {
    const label = media?.label || `${video ? ui.videoFallback : ui.imageFallback} ${ratio.replace(/\s*\/\s*/, ":")}`;
    content = (
      <span className={styles.placeholder} role="img" aria-label={media?.alt || label}>
        {video && <PlaybackIcon playing={false} />}
        {label}
      </span>
    );
  } else if (video) {
    content = <Film media={media} src={source.src} onError={() => setFailed(true)} />;
  } else {
    content = (
      // Static exports use our precomputed WebP widths instead of an image server.
      // eslint-disable-next-line @next/next/no-img-element
      <img
        className={styles.content}
        style={{ objectPosition: media.position }}
        alt={media.alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        sizes={source.srcSet ? sizes : undefined}
        srcSet={source.srcSet}
        src={source.src}
        onLoad={() => setLoaded(true)}
        onError={() => setFailed(true)}
        ref={(image) => {
          // The resource may have finished before hydration.
          if (!image?.complete || loaded) return;
          if (image.naturalWidth) setLoaded(true);
          else setFailed(true);
        }}
      />
    );
  }
  return (
    <span
      className={`${styles.slot} ${loaded && !failed ? "" : styles.skeleton} ${className}`}
      style={{ "--media-ratio": ratio.replace(":", "/") } as CSSProperties}
    >
      {content}
    </span>
  );
}

export default function Media(props: MediaProps) {
  return <Contents key={props.media?.src} {...props} />;
}
