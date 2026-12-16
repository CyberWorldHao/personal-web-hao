"use client";

import { useEffect } from "react";

export default function Motion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const pending = new WeakSet<Element>();
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          if (pending.has(entry.target)) entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        } else {
          pending.add(entry.target);
        }
      }
    }, { rootMargin: "0px 0px -4% 0px" });
    function apply() {
      observer.disconnect();
      if (motion.matches) return;
      elements.forEach(el => observer.observe(el));
    }
    apply();
    motion.addEventListener("change", apply);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", apply);
    };
  }, []);
  return null;
}
