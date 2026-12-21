"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { business, links } from "@/data/data";
import { useLang } from "@/lib/i18n";
import { Nav } from "./nav";
import { Footer } from "./footer";

const agents = ["Sosmed", "YouTube Kids", "Figma", "Trading", "Video", "Lead ardel.dev"];

// ponytail: halaman sementara. Kalau dashboard sudah jadi, ganti isi <main> dengan embed/link ke sana.
export function Agents() {
  const { t } = useLang();
  return (
    <>
      <Nav />
      <main className="night relative flex min-h-[100svh] flex-col justify-center overflow-hidden px-px5 pb-16 pt-36">
        <div className="ambient" aria-hidden />
        <p className="inline-flex w-fit items-center gap-2 rounded-full border border-seam px-4 py-2 text-[13px] font-medium uppercase tracking-[0.12em] text-ink-3">
          <span className="h-2 w-2 animate-pulse rounded-full bg-mustard" /> {t("soon")}
        </p>
        <h1 className="enter-rise mt-8 text-[clamp(52px,7.4vw,124px)] font-medium leading-[0.95] tracking-[-0.045em]">
          AI Agent<span className="dot">.</span>
        </h1>
        <p className="mt-8 max-w-[52ch] text-[clamp(18px,1.4vw,22px)] text-ink-2">{t("agentsLead")}</p>
        <ul className="mt-10 flex flex-wrap gap-3">
          {agents.map((a) => (
            <li key={a} className="glass rounded-full px-5 py-2.5 text-[15px] font-medium text-ink">
              {a}
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-wrap gap-3">
          <a href={business.url} target="_blank" rel="noreferrer" className="pill pill-solid" data-magnetic="40">
            <span data-scramble>{business.name}</span> <ArrowUpRight size={18} />
          </a>
          <Link href={links.contact} className="pill glass" data-magnetic="40">
            <span data-scramble>{t("navContact")}</span>
          </Link>
        </div>
      </main>
      <Footer tone="night" />
    </>
  );
}
