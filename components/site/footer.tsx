"use client";

import { useEffect, useState } from "react";
import { business, socials } from "@/data/data";
import { useLang } from "@/lib/i18n";

/** Footer gaya lama: hak cipta, waktu lokal Bali, sosial. */
export function Footer(_: { tone?: "night" | "auto" }) {
  const { lang, t } = useLang();
  const [time, setTime] = useState("");

  useEffect(() => {
    const fmt = () =>
      new Intl.DateTimeFormat(lang === "id" ? "id-ID" : "en-GB", {
        timeZone: "Asia/Makassar",
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 30_000);
    return () => clearInterval(id);
  }, [lang]);

  const muted = "text-ink-3";
  const strong = "text-ink";

  return (
    <footer className="flex flex-wrap gap-x-14 gap-y-8 px-px5 py-10 text-[15px]">
      <div className="hidden md:block">
        <p className={`label ${muted}`}>{t("copyright")}</p>
        <p className={`mt-2 ${strong}`}>© {new Date().getFullYear()} Putu Ardi Sudarmika</p>
      </div>
      <div className="hidden md:block">
        <p className={`label ${muted}`}>{t("localTime")}</p>
        <p className={`mt-2 tabular-nums ${strong}`}>{time || "\u00a0"} WITA</p>
      </div>
      <div className="md:ml-auto">
        <p className={`label ${muted}`}>{t("socials")}</p>
        <ul className="mt-2 flex flex-wrap gap-x-6 gap-y-2">
          {[...socials, { name: business.name, href: business.url }].map((s) => (
            <li key={s.name}>
              <a href={s.href} target="_blank" rel="noreferrer" data-magnetic="50" className={`uline inline-block ${strong}`}>
                <span data-scramble>{s.name}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
