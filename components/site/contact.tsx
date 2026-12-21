"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowUpRight } from "lucide-react";
import { contactSchema, type ContactValues } from "@/lib/contact";
import { sendEmail } from "@/actions/sendEmail";
import { links } from "@/data/data";
import { useLang } from "@/lib/i18n";
import { Nav } from "./nav";
import { Footer } from "./footer";

/** Halaman kontak gaya lama: judul besar, form bergaris. */
export function Contact() {
  const { t } = useLang();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (v: ContactValues) => {
    setStatus("sending");
    const ok = await sendEmail(v).catch(() => false);
    if (ok) reset();
    setStatus(ok ? "sent" : "error");
  };

  const err = (k: keyof ContactValues) =>
    errors[k] && (
      <p className="mt-2 text-[15px] text-[#b42318] dark:text-[#ffb4a8]" role="alert">
        {k === "email" && errors.email?.type !== "too_small" ? t("errEmail") : t("errRequired")}
      </p>
    );

  const row = "block border-t border-seam py-8";
  const lab = "text-[clamp(20px,1.6vw,26px)] font-medium text-ink-2";
  const inp =
    "mt-3 w-full bg-transparent text-[clamp(20px,1.6vw,26px)] text-ink outline-none placeholder:text-ink-3 focus-visible:outline-none";

  return (
    <div className="night min-h-[100svh]">
      <Nav tone="night" />
      <main className="px-px5 pb-16 pt-36 md:pt-48">
        <h1 className="enter-rise whitespace-pre-line text-[clamp(52px,7.4vw,124px)] font-medium leading-[0.95] tracking-[-0.045em]">
          {t("contactTitle")}
          <span className="dot">.</span>
        </h1>
        <p className="enter-rise mt-8 text-[17px] text-ink-2" style={{ ["--d" as string]: "120ms" }}>
          {t("orEmail")}:{" "}
          <a className="link text-ink" href={links.emailHref}>
            {links.email}
          </a>
        </p>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-20">
          <label className={row}>
            <span className={lab}>{t("fieldName")}</span>
            <input {...register("name")} autoComplete="name" placeholder={t("phName")} aria-invalid={!!errors.name} className={inp} />
            {err("name")}
          </label>
          <label className={row}>
            <span className={lab}>{t("fieldEmail")}</span>
            <input {...register("email")} type="email" autoComplete="email" placeholder={t("phEmail")} aria-invalid={!!errors.email} className={inp} />
            {err("email")}
          </label>
          <label className={`${row} border-b`}>
            <span className={lab}>{t("fieldMessage")}</span>
            <textarea {...register("message")} rows={4} placeholder={t("phMessage")} aria-invalid={!!errors.message} className={`${inp} resize-y`} />
            {err("message")}
          </label>
          <div className="mt-10 flex flex-wrap items-center gap-5">
            <button type="submit" disabled={status === "sending"} className="pill pill-solid !px-9 !py-5 text-[17px] disabled:opacity-60">
              {status === "sending" ? t("sending") : t("send")} <ArrowUpRight size={18} />
            </button>
            <p aria-live="polite" className="text-[16px] text-ink-2">
              {status === "sent" && t("sent")}
              {status === "error" && (
                <>
                  {t("sendFailed")}{" "}
                  <a className="link" href={links.emailHref}>
                    {links.email}
                  </a>
                </>
              )}
            </p>
          </div>
        </form>
      </main>
      <Footer tone="night" />
    </div>
  );
}
