"use client";

import { Download, FileText } from "lucide-react";
import { awards, experiences, links, profile, skillGroups } from "@/data/data";
import { useLang } from "@/lib/i18n";
import { Nav } from "./nav";
import { Footer } from "./footer";

/** Halaman tentang gaya lama: nama besar, peran, bio, baris info, lalu rincian. */
export function About() {
  const { t } = useLang();
  const stats = [
    { k: t("graduated"), v: profile.graduationYear },
    { k: t("gpa"), v: profile.gpa },
    { k: t("campus"), v: profile.university },
    { k: t("base"), v: profile.location },
  ];

  return (
    <>
      <Nav />
      <main className="px-px5 pb-24 pt-36 md:pt-48">
        <h1 className="enter-rise text-[clamp(52px,7.4vw,120px)] font-medium leading-[0.95] tracking-[-0.045em]">{profile.name}</h1>
        <p className="enter-rise mt-5 text-[clamp(22px,2.2vw,32px)] font-medium tracking-[-0.02em] text-ink-2" style={{ ["--d" as string]: "120ms" }}>
          {profile.role}
          <span className="dot"> / </span>
          {t(profile.degree)}
        </p>
        <div className="enter-rise mt-10 max-w-[62ch] space-y-6 text-[18px] leading-relaxed text-ink-2" style={{ ["--d" as string]: "240ms" }}>
          <p>{t("aboutBio1")}</p>
          <p>{t("aboutBio2")}</p>
        </div>
        <div className="enter-rise mt-10 flex flex-wrap gap-3" style={{ ["--d" as string]: "360ms" }}>
          <a href={links.cv} target="_blank" rel="noreferrer" className="pill pill-solid">
            <FileText size={17} strokeWidth={1.75} /> {t("openCv")}
          </a>
          <a href={links.cv} download className="pill glass">
            <Download size={17} strokeWidth={1.75} /> {t("downloadCv")}
          </a>
        </div>

        <dl className="seam-t mt-20 grid grid-cols-2 gap-y-8 pt-10 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.k}>
              <dt className="label">{s.k}</dt>
              <dd className="mt-2 text-[clamp(20px,1.8vw,26px)] font-medium tracking-[-0.02em]">{s.v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-28 grid gap-16 md:grid-cols-12">
          <section className="md:col-span-7">
            <h2 className="reveal text-[clamp(32px,3.4vw,52px)] font-normal tracking-[-0.035em]">
              {t("experience")}
              <span className="dot">.</span>
            </h2>
            <ol className="seam-t mt-8">
              {experiences.map((e) => (
                <li key={e.role + e.org} className="reveal seam-b grid gap-1 py-7 md:grid-cols-[150px_1fr] md:gap-6">
                  <span className="text-[15px] tabular-nums text-ink-3">{t(e.period)}</span>
                  <div>
                    <p className="text-[20px] font-medium tracking-[-0.015em]">{e.role}</p>
                    {e.org && <p className="text-[15px] text-ink-2">{e.org}</p>}
                    <p className="mt-2 max-w-[60ch] text-[16px] text-ink-2">{t(e.detail)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <div className="space-y-16 md:col-span-4 md:col-start-9">
            <section>
              <h2 className="reveal text-[clamp(32px,3.4vw,52px)] font-normal tracking-[-0.035em]">
                {t("skills")}
                <span className="dot">.</span>
              </h2>
              <dl className="mt-8 space-y-5">
                {skillGroups.map((g) => (
                  <div key={g.label.en}>
                    <dt className="text-[15px] font-medium">{t(g.label)}</dt>
                    <dd className="mt-1 text-[15px] text-ink-2">{g.items.join(" · ")}</dd>
                  </div>
                ))}
              </dl>
            </section>
            <section>
              <h2 className="reveal text-[clamp(32px,3.4vw,52px)] font-normal tracking-[-0.035em]">
                {t("awards")}
                <span className="dot">.</span>
              </h2>
              <ul className="mt-8 space-y-4">
                {awards.map((a) => (
                  <li key={a.en} className="reveal text-[15px] text-ink-2">
                    {t(a)}
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </main>
      <div className="seam-t" />
      <Footer />
    </>
  );
}
