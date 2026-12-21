"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Instagram } from "lucide-react";
import { business, links, skillGroups } from "@/data/data";
import { stackIcons } from "@/data/stackIcons";
import { useLang } from "@/lib/i18n";
import { Sections } from "./sections";
import { FullPage } from "./fullpage";
import { Nav } from "./nav";
import { Footer } from "./footer";

const NAME = ["Putu", "Ardi", "Sudarmika"];
const fade = {
  WebkitMaskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
  maskImage: "linear-gradient(to right, transparent, #000 8%, #000 92%, transparent)",
};

function Marquee({ children, speed = "40s", reverse = false, className = "" }: { children: React.ReactNode; speed?: string; reverse?: boolean; className?: string }) {
  return (
    <div className={`overflow-hidden ${className}`} style={fade}>
      <div className={`marquee flex w-max ${reverse ? "marquee-rev" : ""}`} style={{ ["--speed" as string]: speed }}>
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}

/** Logo alat yang terlempar acak (gaya bagian kontak lama). Posisi tetap supaya aman untuk SSR. */
function StackTiles() {
  const n = stackIcons.length;
  return (
    <>
      {stackIcons.map((s, i) => {
        const left = 92 - (i * 84) / (n - 1);
        const top = i === 0 ? 65 : i === n - 1 ? 35 : 30 + ((i * 37) % 41);
        const rot = ((i * 53) % 61) - 30;
        return (
          <div
            key={s.name}
            title={s.name}
            className="stack-tile"
            style={{ ["--l" as string]: `${left}%`, ["--t" as string]: `${top}%`, ["--r" as string]: `${rot}deg`, ["--i" as string]: i, background: s.bg, zIndex: (i * 7) % 10 }}
          >
            <svg viewBox="0 0 24 24" fill={s.fg} aria-hidden>
              <path d={s.d} />
            </svg>
          </div>
        );
      })}
    </>
  );
}

export function Home() {
  const { t } = useLang();
  const stackTop = [...skillGroups[0].items, "Figma"];
  const stackBottom = [...skillGroups[1].items, ...skillGroups[2].items, "Git"];

  return (
    <>
      <Nav tone="night" />
      <Sections />
      <main>
        <FullPage>
        {/* ── 1. Hero: posisi lama, patung diganti panel kaca ── */}
        <section className="section fp night relative h-[100svh] min-h-[640px] overflow-hidden">
          <div className="ambient" aria-hidden />
          <div className="absolute left-px5 top-[17%] z-20 md:top-[30%]">
            <ArrowDownRight className="enter-rise nudge mb-7 h-8 w-8 text-ink" strokeWidth={1.5} />
            <p className="enter-rise text-[clamp(30px,3.2vw,46px)] font-normal leading-[1.25] tracking-[-0.02em]" style={{ ["--d" as string]: "120ms" }}>
              Frontend
              <br />
              Developer<span className="dot">.</span>
            </p>
            <p className="enter-rise mt-4 text-[15px] text-ink-3" style={{ ["--d" as string]: "240ms" }}>
              {t("based")}
            </p>
            <Link href={links.work} className="enter-rise glass mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-[15px] font-medium md:hidden" style={{ ["--d" as string]: "360ms" }}>
              {t("latestWork").replace("\n", " ")} <ArrowUpRight size={16} />
            </Link>
          </div>

          {/* nama raksasa berjalan, lewat di belakang kaca */}
          <h1 className="absolute inset-x-0 bottom-[7%] z-0 md:bottom-[6%]">
            <span className="sr-only">Putu Ardi Sudarmika</span>
            <Marquee speed="32s">
              {NAME.map((w) => (
                <span key={w} aria-hidden className="whitespace-nowrap pr-[0.35em] text-[clamp(120px,15vw,250px)] font-medium leading-[1.05] tracking-[-0.04em] text-ink">
                  {w} <span className="text-ink opacity-20">–</span>
                </span>
              ))}
            </Marquee>
          </h1>

          {/* panel kaca di tengah */}
          <div className="enter-pane glass absolute bottom-[5%] left-1/2 z-10 flex h-[34svh] max-h-[560px] md:h-[58svh] w-[clamp(220px,25vw,380px)] -translate-x-1/2 flex-col items-center justify-between rounded-[40px] px-6 py-8">
            <span className="text-[12px] font-medium uppercase tracking-[0.24em] text-ink-3">Ardee.dev</span>
            <span className="grid h-[clamp(88px,8vw,120px)] w-[clamp(88px,8vw,120px)] place-items-center overflow-hidden rounded-full bg-paper shadow-[0_16px_36px_-18px_rgba(40,70,100,0.35)]">
              <Image src="/img/logo-mark.svg" alt="Logo Ardee.dev" width={120} height={120} priority />
            </span>
            <span className="text-[12px] font-medium uppercase tracking-[0.24em] text-ink-3">Bali · 2026</span>
          </div>

          <Link
            href={links.work}
            data-magnetic="50"
            className="enter-rise glass group absolute right-px5 top-[64%] z-20 hidden items-center gap-6 rounded-full py-3 pl-8 pr-3 text-[17px] font-medium leading-snug text-ink md:top-[40%] md:flex"
            style={{ ["--d" as string]: "500ms" }}
          >
            <span className="whitespace-pre-line" data-scramble>{t("latestWork")}</span>
            <span className="grid h-16 w-16 place-items-center overflow-hidden rounded-full bg-paper spin-hover">
              <Image src="/img/logo-mark.svg" alt="" width={64} height={64} />
            </span>
          </Link>
        </section>

        {/* ── 2. Pengantar + karya pilihan ── */}
        <section className="section fp-auto-height-responsive fp">
          <div className="flex min-h-[100svh] flex-col justify-center px-px5 py-24">
          <div className="anime flex flex-col gap-8 md:flex-row-reverse md:items-stretch md:gap-12">
            <p className="text-[clamp(22px,2vw,32px)] leading-[1.35] tracking-[-0.015em] text-ink-2 md:w-2/3">{t("introPara")}</p>
            <Link href={links.work} data-magnetic="50" className="glass group flex items-center justify-center gap-3 rounded-[28px] p-6 text-[20px] md:w-1/3 md:rounded-full">
              <span data-scramble>{t("allWork")}</span>
              <ArrowUpRight className="transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" size={22} />
            </Link>
          </div>
          <div className="seam-t my-12" />
          <Link href={links.work} className="anime group relative block h-[320px] overflow-hidden rounded-[32px] bg-ground-2 md:h-[44svh] md:rounded-[48px]">
            <div className="ambient" aria-hidden />
            <div className="absolute inset-0 grid place-items-center p-6">
              <div className="float glass rounded-[32px] px-10 py-8 text-center">
                <h2 className="text-[clamp(40px,6vw,92px)] font-medium leading-none tracking-[-0.04em]">
                  <span data-scramble>{t("featured")}</span>
                  <span className="dot">.</span>
                </h2>
                <p className="mt-3 text-[15px] text-ink-3">{t("featuredSub")}</p>
              </div>
            </div>
          </Link>
          </div>
        </section>

        {/* ── 3. Alat: logo terlempar di belakang lensa kaca ── */}
        <section className="section fp relative h-[100svh] min-h-[600px] overflow-hidden" aria-labelledby="stack-title">
          <ul className="sr-only">
            {stackIcons.map((s) => (
              <li key={s.name}>{s.name}</li>
            ))}
          </ul>
          <div className="stack-lens glass absolute left-1/2 top-1/2 z-[60] grid aspect-square w-[clamp(220px,24vw,360px)] -translate-x-1/2 -translate-y-1/2 place-content-center rounded-full p-8 text-center">
            <h2 id="stack-title" className="text-[clamp(48px,5vw,84px)] font-medium leading-none tracking-[-0.04em]">
              <span data-scramble>{t("stackShort")}</span>
              <span className="dot">.</span>
            </h2>
            <p className="mx-auto mt-3 max-w-[18ch] text-[14px] leading-snug text-ink-2">{t("stackTitle")}</p>
          </div>
          <div className="stack-field absolute inset-0" aria-hidden>
            <StackTiles />
          </div>
        </section>

        {/* ── 4. ardel.dev ── */}
        <section className="section fp-auto-height-responsive fp night relative overflow-hidden">
          <div className="relative flex min-h-[100svh] items-center px-px5 py-24">
          <div className="ambient" aria-hidden />
          <div className="anime glass relative flex min-h-[460px] w-full max-w-[520px] flex-col justify-between rounded-[32px] p-8 md:p-10">
            <span className="self-end text-[13px] tabular-nums text-ink-3">{business.instagramHandle}</span>
            <div>
              <h2 className="whitespace-pre-line text-[clamp(36px,3.6vw,52px)] font-normal leading-[1.05] tracking-[-0.03em]">
                {t("bizTitle")}
              </h2>
              <p className="mt-5 max-w-[40ch] text-[16px] text-ink-2">{t("bizBody")}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={business.url} target="_blank" rel="noreferrer" data-magnetic="40" className="pill pill-solid">
                  <span data-scramble>{t("bizCta")}</span> <ArrowUpRight size={17} />
                </a>
                <a href={business.instagram} target="_blank" rel="noreferrer" data-magnetic="40" className="pill glass text-ink">
                  <Instagram size={17} strokeWidth={1.75} /> <span data-scramble>Instagram</span>
                </a>
              </div>
            </div>
            <div className="mt-10 flex items-center justify-between">
              <span className="text-[13px] font-medium uppercase tracking-[0.2em] text-ink-3">{business.name}</span>
              <a href={business.url} target="_blank" rel="noreferrer" aria-label={t("bizCta")} data-magnetic="30" className="glass grid h-10 w-10 place-items-center rounded-full">
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>
          </div>
        </section>

        {/* ── 5. Kontak ── */}
        <section className="section fp-auto-height-responsive fp night relative">
          <div className="flex min-h-[100svh] flex-col">
          <div className="seam-t mx-px5 border-seam" />
          <div className="flex flex-1 flex-col items-center justify-center px-px5 py-16 text-center">
            <Link
              href={links.contact}
              data-magnetic="100"
              className="anime group inline-block text-[clamp(72px,14vw,220px)] font-medium leading-[0.95] tracking-[-0.05em] transition-colors hover:text-mustard"
             
            >
              <span data-scramble>{t("contactBig")}</span>
              <span className="dot">.</span>
            </Link>
            <p className="anime mt-6 max-w-[40ch] text-[17px] text-ink-2">
              {t("contactLine")}
            </p>
            <a href={links.emailHref} className="anime uline mt-3 text-[17px] text-ink">
              <span data-scramble>{links.email}</span>
            </a>
          </div>
          <Footer tone="night" />
          </div>
        </section>
        </FullPage>
      </main>
    </>
  );
}
