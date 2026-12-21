"use client";

import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { archive } from "@/data/archive";
import { useLang } from "@/lib/i18n";
import { Nav } from "./nav";
import { Footer } from "./footer";

export function Archive() {
  const { t } = useLang();
  return (
    <>
      <Nav />
      <main className="px-px5 pb-28 pt-36 md:pt-48">
        <a href="/" className="link inline-flex items-center gap-1.5 text-[15px]">
          <ArrowLeft size={16} /> {t("backHome")}
        </a>
        <h1 className="enter-rise mt-6 text-[clamp(44px,6.2vw,88px)] font-medium leading-[0.98] tracking-[-0.038em]">
          {t("archiveTitle")}
        </h1>
        <p className="enter-rise mt-5 max-w-[50ch] text-[18px] text-ink-2" style={{ ["--d" as string]: "120ms" }}>
          {t("archiveLead")}
        </p>

        <div className="mt-20 space-y-20">
          {archive.map((g) => (
            <section key={g.label.en} className="reveal grid gap-6 md:grid-cols-12">
              <h2 className="label md:col-span-3 md:pt-7">{t(g.label)}</h2>
              <ul className="seam-t md:col-span-9">
                {g.items.map((it) => {
                  const body = (
                    <>
                      <span>
                        <span className="flex flex-wrap items-center gap-3">
                          <span className="text-[20px] font-medium tracking-[-0.015em]">{it.name}</span>
                          {it.featured && (
                            <span className="rounded-full border border-seam px-2.5 py-0.5 text-[12px] font-medium text-ink-3">
                              {t("onDisplay")}
                            </span>
                          )}
                        </span>
                        <span className="mt-1.5 block max-w-[62ch] text-[16px] text-ink-2">{t(it.summary)}</span>
                        <span className="mt-1 block text-[14px] text-ink-3">{it.stack}</span>
                      </span>
                      {it.href && (
                        <ArrowUpRight size={20} strokeWidth={1.5} className="mt-1 shrink-0 text-ink-3 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
                      )}
                    </>
                  );
                  const cls = "group flex justify-between gap-6 py-6";
                  return (
                    <li key={it.name} className="reveal seam-b">
                      {it.href ? (
                        <a href={it.href} target="_blank" rel="noreferrer" className={cls}>
                          {body}
                        </a>
                      ) : (
                        <div className={cls}>{body}</div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}
