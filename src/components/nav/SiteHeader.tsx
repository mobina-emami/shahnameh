"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { NAV, type NavItem } from "@/lib/site";

function Item({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  if (!item.ready) {
    return (
      <span className="flex cursor-default items-center gap-2 text-parchment/40" aria-disabled="true">
        {item.label}
        <span className="rounded-pill border border-stone/50 px-1.5 text-[0.65rem] leading-5 text-stone">به‌زودی</span>
      </span>
    );
  }
  const cls = "relative text-parchment/85 transition-colors duration-[var(--dur-quick)] hover:text-gold after:absolute after:inset-x-0 after:-bottom-1 after:h-px after:origin-right after:scale-x-0 after:bg-gold after:transition-transform after:duration-[var(--dur-base)] hover:after:scale-x-100";
  if (item.external) {
    return (
      <a href={item.href} className={cls} onClick={onNavigate} target="_blank" rel="noopener">
        {item.label}
      </a>
    );
  }
  return (
    <Link href={item.href} className={cls} onClick={onNavigate}>
      {item.label}
    </Link>
  );
}

/** Global navigation: inline on wide screens, a full-height ink drawer on small ones. */
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[var(--z-nav)] transition-colors duration-[var(--dur-base)] ${
        scrolled || open ? "bg-ink/90 backdrop-blur-sm shadow-[0_1px_0_rgb(198_161_91/0.2)]" : "bg-transparent"
      }`}
    >
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:start-4 focus:top-4 focus:bg-gold focus:px-3 focus:py-1 focus:text-ink">
        پرش به محتوا
      </a>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 sm:px-10" aria-label="ناوبری اصلی">
        <Link href="/" className="flex items-center gap-3 font-display text-2xl text-gold">
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            <path d="M12 1l3 5.5 6-1.5-1.5 6 5.5 3-5.5 3 1.5 6-6-1.5-3 5.5-3-5.5-6 1.5 1.5-6L1 14l5.5-3L5 5l6 1.5z" fill="none" stroke="currentColor" />
          </svg>
          شاهنامه
        </Link>

        <ul className="hidden items-center gap-7 text-[0.95rem] lg:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <Item item={item} />
            </li>
          ))}
        </ul>

        <button
          ref={toggle}
          type="button"
          className="grid h-11 w-11 place-items-center text-gold lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "بستن منو" : "باز کردن منو"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden="true">
            {open ? (
              <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" />
            ) : (
              <path d="M4 7h16M8 12h12M4 17h16" stroke="currentColor" strokeWidth="1.5" />
            )}
          </svg>
        </button>
      </nav>

      <div
        id="mobile-nav"
        hidden={!open}
        className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-gold/20 bg-ink px-8 py-10 lg:hidden"
      >
        <ul className="space-y-6 font-display text-3xl">
          {NAV.map((item) => (
            <li key={item.href}>
              <Item item={item} onNavigate={() => setOpen(false)} />
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
