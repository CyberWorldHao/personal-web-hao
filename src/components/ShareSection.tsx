"use client";

import { useEffect, useState } from "react";
import { shareLabels, whatsappHref, type ShareBlock } from "@/data/contact";
import Icon from "./Icon";
import styles from "./contact.module.css";

function currentUrl() {
  return window.location.href.split("#")[0];
}

export default function ShareSection({ block, url }: { block: ShareBlock; url: string }) {
  const labels = { ...shareLabels, ...block.labels };
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");

  useEffect(() => {
    if (status !== "copied") return;
    const timer = window.setTimeout(() => setStatus("idle"), 2200);
    return () => window.clearTimeout(timer);
  }, [status]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(currentUrl());
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className={styles.share} data-layout={block.layout ?? "center"}>
      <div>
        {block.eyebrow && <p className="eyebrow">{block.eyebrow}</p>}
        <h2 id={`${block.id}-title`}>{block.title}</h2>
        {block.subtitle && <p className="lead">{block.subtitle}</p>}
      </div>
      <div>
        <div className="actions">
          <a
            className="button"
            href={whatsappHref(block.message, url)}
            onClick={(event) => {
              event.currentTarget.href = whatsappHref(block.message, currentUrl());
            }}
            target="_blank"
            rel="noopener noreferrer"
          >
            {labels.share}
            <Icon name="upRight" size={18} />
          </a>
          <button type="button" className="button secondary" onClick={copyLink}>
            {labels.copy}
          </button>
        </div>
        <div role="status" className={styles.feedback}>
          {status === "copied" && labels.copied}
          {status === "manual" && (
            <label>
              {labels.manual}
              <input value={currentUrl()} readOnly onFocus={(event) => event.target.select()} />
            </label>
          )}
        </div>
      </div>
    </div>
  );
}
