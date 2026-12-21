"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Moon, Sparkles, Sun } from "lucide-react";
import { business, links, socials } from "@/data/data";
import { useLang } from "@/lib/i18n";

/** Logo kiri atas + kapsul kaca kanan atas (tema, bahasa, menu). */
export function Nav(_: { tone?: "night" | "auto" }) {
  const { lang, setLang, t } = useLang();
  const [dark, setDark] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    // halaman fullPage: kunci juga gulir per layar selama menu terbuka
    (window as unknown as { fullpage_api?: { setAllowScrolling: (v: boolean) => void } }).fullpage_api?.setAllowScrolling(!open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const toggleTheme = () => {
    const next = !dark;
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
    setDark(next);
  };

  const items = [
    { href: links.home, label: t("navHome") },
    { href: links.work, label: t("navWork") },
    { href: links.about, label: t("navAbout") },
    { href: links.archive, label: t("navArchive") },
    { href: links.agents, label: t("navAgents") },
    { href: links.contact, label: t("navContact") },
  ];

  return (
    <>
      {/* Satu baris header: logo kiri & kapsul kanan, tinggi dan jarak tepi sama */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex items-center justify-between px-px5 pt-5 md:pt-8">
      <Link
        href="/"
        aria-label="Ardee.dev"
        data-magnetic="50"
        className="glass group pointer-events-auto flex h-[52px] items-center gap-2.5 rounded-full pl-2 pr-2 text-[18px] font-medium tracking-[-0.03em] text-ink sm:pr-5"
      >
        <span className="grid h-9 w-9 place-items-center overflow-hidden rounded-full bg-paper transition-transform duration-[600ms] group-hover:-rotate-[360deg]">
          <Image src="/img/logo-mark.svg" alt="" width={36} height={36} />
        </span>
        <span className="hidden sm:inline">
          Ardee<span className="dot">.</span>dev
        </span>
      </Link>

      <div className="glass pointer-events-auto flex h-[52px] items-center gap-0.5 rounded-full p-1.5 text-ink">
        <Link
          href={links.agents}
          data-magnetic="30"
          aria-label={t("navAgents")}
          title={t("navAgents")}
          className="flex h-10 items-center gap-1.5 rounded-full px-3 text-[13px] font-semibold transition-colors hover:bg-[var(--seam)]"
        >
          <Sparkles size={16} strokeWidth={1.75} className="text-mustard" />
          <span className="hidden sm:inline" data-scramble>{t("navAgents")}</span>
        </Link>
        <button
          type="button"
          onClick={toggleTheme}
          data-magnetic="30"
          aria-label={dark ? t("themeLight") : t("themeDark")}
          className="grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-[var(--seam)]"
        >
          {dark ? <Sun size={18} strokeWidth={1.75} /> : <Moon size={18} strokeWidth={1.75} />}
        </button>
        <button
          type="button"
          onClick={() => setLang(lang === "id" ? "en" : "id")}
          aria-label={t("langSwitch")}
          className="flex h-10 items-center rounded-full px-1 text-[13px] font-semibold tracking-[0.06em]"
        >
          {(["id", "en"] as const).map((l) => (
            <span
              key={l}
              className={`rounded-full px-2.5 py-1.5 transition-colors duration-300 ${
                lang === l ? "bg-ink text-ground" : "text-ink-3"
              }`}
            >
              {l.toUpperCase()}
            </span>
          ))}
        </button>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          data-magnetic="30"
          aria-label={open ? t("closeMenu") : t("openMenu")}
          aria-expanded={open}
          className="group grid h-10 w-12 place-items-center rounded-full transition-colors hover:bg-[var(--seam)]"
        >
          <span className="relative block h-3 w-6">
            <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-[1.5px] w-full bg-current transition-transform duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>
      </header>

      {/* Menu layar penuh: tirai kaca yang turun dari atas */}
      <div
        aria-hidden={!open}
        // React 18 belum mengenal `inert`; string kosong tetap dirender sebagai atribut.
        {...(open ? {} : { inert: "" as unknown as boolean })}
        className="night fixed inset-0 z-40 flex flex-col justify-between px-px5 pb-10 pt-32 transition-[clip-path] duration-700 md:pt-40"
        style={{
          clipPath: open ? "inset(0 0 0 0 round 0)" : "inset(0 0 100% 0 round 0 0 48px 48px)",
          transitionTimingFunction: "var(--ease-out)",
        }}
      >
        <nav aria-label="Menu">
          <ul>
            {items.map((i, n) => (
              <li key={i.href} className="overflow-hidden">
                <Link
                  href={i.href}
                  onClick={() => setOpen(false)}
                  data-magnetic="100"
                  className="inline-block py-1 text-[clamp(40px,min(8vw,11svh),112px)] font-medium leading-[1.02] tracking-[-0.04em] text-ink transition-colors duration-300 hover:text-mustard"
                >
                  {/* tirai masuk di elemen dalam, supaya magnet GSAP di link tidak diperlambat transisi */}
                  <span
                    className="block transition-transform duration-700"
                    style={{
                      transform: open ? "none" : "translateY(100%)",
                      transitionDelay: open ? `${120 + n * 60}ms` : "0ms",
                      transitionTimingFunction: "var(--ease-out)",
                    }}
                  >
                    <span data-scramble>{i.label}</span>
                    <span className="dot">.</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex flex-wrap items-end justify-between gap-6 text-[15px] text-ink-2">
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {[...socials, { name: business.name, href: business.url }].map((s) => (
              <li key={s.name}>
                <a href={s.href} target="_blank" rel="noreferrer" data-magnetic="50" className="uline inline-block hover:text-ink">
                  <span data-scramble>{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href={links.emailHref} data-magnetic="50" className="uline inline-block hover:text-ink">
            <span data-scramble>{links.email}</span>
          </a>
        </div>
      </div>
    </>
  );
}
