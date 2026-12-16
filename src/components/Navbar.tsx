"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import type { SiteProfile } from "@/data/profile";
import { ui } from "@/data/ui";
import Icon from "./Icon";
import Media from "./Media";

type Props = Pick<SiteProfile, "brand" | "nav" | "action"> & { first: string };

function wrapFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const controls = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
  const first = controls[0];
  const last = controls[controls.length - 1];
  if (event.target === (event.shiftKey ? first : last)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

export default function Navbar({ brand, nav, action, first }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState("#" + first);
  const [raised, setRaised] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-section]"));
    const links = [...nav, ...(action ? [action] : [])];
    let frame = 0;
    function update() {
      frame = 0;
      setRaised(window.scrollY > 20);
      const visible = targets.filter(el => el.getBoundingClientRect().top < innerHeight * 0.32);
      const section = visible.reverse().find(el => links.some(link => link.href === "#" + el.id));
      setActive("#" + (section?.id ?? first));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    const wide = window.matchMedia("(min-width: 62rem)");
    const close = () => { if (wide.matches) dialog.current?.close(); };
    wide.addEventListener("change", close);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      wide.removeEventListener("change", close);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [nav, action, first]);

  function menuLinks() {
    return nav.map(link => (
      <a key={link.href} href={link.href} aria-current={active === link.href ? "location" : undefined}
        onClick={() => dialog.current?.close()}>{link.label}</a>
    ));
  }

  return (
    <header className={`masthead${raised ? " raised" : ""}`}>
      <nav className="wrap nav-inner" aria-label={ui.primary}>
        <a href={"#" + first} className="brand">
          <Media className="brand-mark" media={brand.logo} sizes="40px" />
          <span>{brand.wordmark}</span>
        </a>
        <div className="nav-links">{menuLinks()}</div>
        <div className="nav-actions">
          {action && <a className="button nav-cta" href={action.href} aria-current={active === action.href ? "location" : undefined}>
            {action.label}<Icon name="upRight" size={16} /></a>}
          {nav.length > 0 && <button type="button" className="icon-btn menu-open" aria-label={ui.menu}
            aria-controls="menu" aria-expanded={open} onClick={() => {
              dialog.current?.showModal();
              setOpen(true);
            }}><Icon name="menu" /></button>}
        </div>
        <dialog id="menu" aria-label={ui.primary} ref={dialog} className="mobile-menu"
          onKeyDown={wrapFocus} onClose={() => setOpen(false)}>
          <div className="menu-top">
            <span className="brand">{brand.wordmark}</span>
            <button type="button" className="icon-btn" aria-label={ui.close} onClick={() => dialog.current?.close()}>
              <Icon name="close" />
            </button>
          </div>
          {menuLinks()}
          {action && <a href={action.href} onClick={() => dialog.current?.close()}>{action.label}<Icon name="upRight" /></a>}
        </dialog>
      </nav>
    </header>
  );
}
