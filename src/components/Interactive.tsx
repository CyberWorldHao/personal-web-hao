"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { Section, WorkItem } from "@/data/profile";
import { ui } from "@/data/ui";
import Media from "./Media";
import Icon from "./Icon";

export const Catalog = dynamic(() => import("./Catalog"));

function WorkVisual({ item, inline = false }: { item: WorkItem; inline?: boolean }) {
  const sizes = inline ? "100vw" : "(min-width: 1440px) 720px, 54vw";
  return (
    <div className={inline ? "story-inline" : "story-visual"}>
      <Media className="work-art" media={item.media}
        sizes={item.preview ? "(min-width: 900px) 300px, 160px" : sizes} />
      {item.preview && <div className="work-preview">
        <span aria-hidden="true" />
        <Media media={item.preview} sizes={sizes} />
      </div>}
    </div>
  );
}

export function Showcase({ items }: { items: WorkItem[] }) {
  const stories = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const articles = stories.current!.querySelectorAll("article");
    let observer: IntersectionObserver;
    function watch() {
      observer?.disconnect();
      const margin = Math.round(window.innerHeight * 0.42);
      observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) setCurrent(Number((entry.target as HTMLElement).dataset.index));
        }
      }, { rootMargin: `-${margin}px 0px` });
      articles.forEach(article => observer.observe(article));
    }
    watch();
    window.addEventListener("resize", watch);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", watch);
    };
  }, []);

  return (
    <div ref={stories} className="stories grid-12">
      <div className="story-sticky">
        {items.map((item, index) => (
          <div key={item.title} className="story-layer" data-active={index === current} inert={index !== current}>
            <WorkVisual item={item} />
          </div>
        ))}
      </div>
      <div className="story-copy">
        {items.map((item, index) => (
          <article key={item.title} data-index={index} onFocus={() => setCurrent(index)}>
            <WorkVisual item={item} inline />
            <div className="story-text" data-reveal>
              <span className="step">{String(index + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span>
              <h3>{item.title}</h3>
              <p className="lead">{item.text}</p>
              {!!item.tags?.length && <ul className="tags">{item.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>}
              {item.link && <a className="text-link" href={item.link.href}>{item.link.label}<Icon name="upRight" size={17} /></a>}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export function Gallery({ block }: { block: Extract<Section, { type: "gallery" }> }) {
  const { items } = block;
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  function move(index: number) {
    const el = track.current!;
    el.scrollTo({ left: el.clientWidth * ((index + items.length) % items.length) });
  }
  return (
    <div role="region" aria-roledescription={ui.gallery} aria-label={block.title} className="gallery" data-reveal
      onKeyDown={event => {
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(current + (event.key === "ArrowLeft" ? -1 : 1));
        }
      }}>
      <div className="gallery-track" tabIndex={0} ref={track} onScroll={event => {
        const el = event.currentTarget;
        setCurrent(Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / el.clientWidth))));
      }}>
        {items.map((item, i) => (
          <div key={i} role="group" aria-roledescription={ui.slide} aria-label={`${i + 1} / ${items.length}`}>
            <Media media={item.media} className="gallery-image" sizes="(min-width: 1440px) 1250px, 90vw" />
          </div>
        ))}
      </div>
      <div className="gallery-bottom">
        <p aria-live="polite" aria-atomic="true">
          <span className="step">{current + 1} / {items.length}</span>{items[current].caption}
        </p>
        {items.length > 1 && <div className="actions">
          <button className="icon-btn" aria-label={ui.previous} onClick={() => move(current - 1)}><Icon name="back" /></button>
          <button className="icon-btn" aria-label={ui.next} onClick={() => move(current + 1)}><Icon name="arrow" /></button>
        </div>}
      </div>
    </div>
  );
}
