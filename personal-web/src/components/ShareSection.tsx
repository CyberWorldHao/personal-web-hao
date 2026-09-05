"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { profile, siteUrl } from "@/data/profile";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function pageUrl(): string {
  if (typeof window === "undefined") {
    return siteUrl;
  }
  return window.location.href.split("#")[0];
}

function buildShareMessage(url: string): string {
  return `${profile.name} — ${profile.title} at ${profile.company}. View my profile: ${url}`;
}

function whatsappHref(url: string): string {
  return `https://wa.me/?text=${encodeURIComponent(buildShareMessage(url))}`;
}

export default function ShareSection() {
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      id="share"
      className="bg-brand-100 px-4 py-20 text-brand-800 sm:px-6 sm:py-28 lg:px-8 lg:py-32"
    >
      <motion.div
        className="mx-auto max-w-3xl text-center"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.35 }}
        variants={fadeUp}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="text-xs tracking-[0.22em] text-brand-500 uppercase">
          Share
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
          Pass this card along
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-brand-600 sm:text-lg">
          Send a WhatsApp message with my details, or copy the link to this page.
        </p>

        <div className="mt-10 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <a
            href={whatsappHref(siteUrl)}
            onClick={(event) => {
              event.currentTarget.href = whatsappHref(pageUrl());
            }}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-800 px-8 text-sm font-medium tracking-wide text-brand-50 transition-colors hover:bg-brand-700"
          >
            Share my profile
          </a>
          <button
            type="button"
            onClick={copyLink}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-brand-400 bg-brand-50 px-8 text-sm font-medium tracking-wide text-brand-800 transition-colors hover:border-brand-600 hover:bg-brand-100"
          >
            Copy link
          </button>
        </div>
      </motion.div>

      <div
        role="status"
        aria-live="polite"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full bg-brand-800 px-5 py-3 text-sm text-brand-50 shadow-lg transition-all duration-300 ${
          copied ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        {copied ? "Link copied" : ""}
      </div>
    </section>
  );
}
