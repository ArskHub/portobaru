"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { projects } from "@/data/projects";
import { links } from "@/data/data";
import { useLang } from "@/lib/i18n";
import { Nav } from "./nav";
import { Footer } from "./footer";
import { ProjectArt } from "./projectArt";
import { Sections } from "./sections";
import { FullPage } from "./fullpage";

type FpApi = { moveTo: (n: number) => void; silentMoveTo: (n: number) => void };
const fpApi = () => (window as unknown as { fullpage_api?: FpApi }).fullpage_api;

const pad = (n: number) => String(n).padStart(2, "0");

/** Halaman karya gaya lama: satu proyek satu layar, indikator garis di bawah. */
export function Work() {
  const { t } = useLang();
  const [active, setActive] = useState(0);
  const slides = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { threshold: 0.6 },
    );
    slides.current.forEach((s) => s && io.observe(s));
    // ?case=3 membuka langsung karya No. 03
    const n = Number(new URLSearchParams(location.search).get("case"));
    const jump = setTimeout(() => {
      if (n >= 1 && n <= projects.length) fpApi() ? fpApi()!.silentMoveTo(n) : slides.current[n - 1]?.scrollIntoView();
    }, 60);
    return () => {
      io.disconnect();
      clearTimeout(jump);
    };
  }, []);

  const go = (i: number) => (fpApi() ? fpApi()!.moveTo(i + 1) : slides.current[i]?.scrollIntoView({ behavior: "smooth" }));

  return (
    <>
      <Nav />
      <Sections />
      <main>
        <FullPage stagger={0.03}>
        {projects.map((p, i) => {
          const [first, ...rest] = p.title.split(" ");
          return (
            <section
              key={p.slug}
              ref={(el) => {
                slides.current[i] = el;
              }}
              data-i={i}
              aria-label={p.title}
              className="section fp-auto-height-responsive fp"
            >
              <div className="grid min-h-[100svh] content-center gap-10 px-px5 pb-24 pt-28 md:grid-cols-12 md:gap-8">
              <div className="anime md:col-span-5">
                <h2 className="text-[clamp(52px,7vw,120px)] font-medium leading-[0.95] tracking-[-0.04em] text-brand dark:text-paper">
                  {first}
                  {rest.length > 0 && (
                    <>
                      <br />
                      {rest.join(" ")}
                    </>
                  )}
                </h2>
                <div className="mt-8 space-y-4" aria-hidden>
                  <div className="h-[2px] w-24 rounded-full bg-ink-3" />
                  <div className="ml-14 h-[2px] w-24 rounded-full bg-ink-3" />
                </div>
                <p className="mt-8 text-[clamp(18px,1.4vw,22px)] text-ink">
                  {t(p.kind)} · {p.stack}
                </p>
                <p className="mt-3 max-w-[48ch] text-[17px] text-ink-2">{t(p.summary)}</p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="pill pill-solid !px-8 !py-4 text-[16px]">
                      <span data-scramble>{t("live")}</span> <ArrowUpRight size={18} />
                    </a>
                  )}
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer" className="pill glass !px-7 !py-4 text-[16px]">
                      <Github size={17} strokeWidth={1.75} /> <span data-scramble>{t("source")}</span>
                    </a>
                  )}
                  {p.isPrivate && !p.link && (
                    <span className="inline-flex items-center gap-2 rounded-full border border-seam px-4 py-2 text-[13px] font-medium uppercase tracking-[0.12em] text-ink-3">
                      <Lock size={14} /> {t("private")}
                    </span>
                  )}
                </div>
              </div>

              <div className="anime relative md:col-span-7 md:pl-6">
                <div className="glass overflow-hidden rounded-[28px] md:rounded-[36px]">
                  <div className="relative aspect-[16/10]">
                    {p.image ? (
                      <Image src={p.image} alt={`Tampilan ${p.title}`} fill sizes="(min-width: 768px) 55vw, 90vw" className="object-cover object-top" priority={i === 0} />
                    ) : (
                      <div className="h-full w-full p-[3%] text-ink">
                        <ProjectArt slug={p.slug} />
                      </div>
                    )}
                    {!p.image && (
                      <span className="absolute left-5 top-4 text-[12px] font-medium text-ink-3">
                        {t("illustration")}
                      </span>
                    )}
                  </div>
                </div>
                {/* nomor besar di atas kaca, seperti kartu lama */}
                <div className="glass absolute -bottom-6 right-4 grid h-[clamp(96px,10vw,168px)] w-[clamp(96px,10vw,168px)] place-items-center rounded-[28px] md:-bottom-8 md:-right-4">
                  <span className="text-[clamp(48px,5.4vw,96px)] font-medium tabular-nums tracking-[-0.04em] text-ink">{pad(i + 1)}</span>
                </div>
              </div>
              </div>
            </section>
          );
        })}

        <section className="section fp-auto-height-responsive">
          <div className="flex min-h-[100svh] flex-col justify-end">
          <div className="px-px5 pb-16">
            <Link href={links.archive} className="group inline-flex items-center gap-3 text-[clamp(32px,4vw,64px)] font-medium tracking-[-0.035em]">
              {t("archiveLink")}
              <ArrowUpRight className="h-[0.8em] w-[0.8em] transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
          <div className="seam-t" />
          <Footer />
          </div>
        </section>
        </FullPage>
      </main>

      {/* indikator garis */}
      <nav aria-label={t("navWork")} className="glass fixed bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-end gap-1 rounded-full px-4 py-2.5">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => go(i)}
            aria-label={`${t("goTo")} ${pad(i + 1)}: ${p.title}`}
            aria-current={i === active}
            className="grid h-7 w-4 place-items-end justify-center"
          >
            <span className={`block w-[2px] rounded-full bg-ink transition-all duration-500 ${i === active ? "h-7" : "h-3 opacity-50"}`} />
          </button>
        ))}
      </nav>
    </>
  );
}
