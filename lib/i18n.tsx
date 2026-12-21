"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Lang = "id" | "en";
/** Teks dua bahasa. */
export type L = { id: string; en: string };

const dict = {
  navHome: { id: "Beranda", en: "Home" },
  navWork: { id: "Karya", en: "Work" },
  navAbout: { id: "Tentang", en: "About" },
  navArchive: { id: "Arsip", en: "Archive" },
  navContact: { id: "Kontak", en: "Contact" },
  navAgents: { id: "AI Agent", en: "AI Agent" },
  agentsLead: {
    id: "Asisten AI yang mengurus konten sosmed, video, desain, riset trading, dan mencari klien untuk ardel.dev. Masih saya bangun, segera dibuka di sini.",
    en: "AI assistants that handle social content, video, design, trading research, and lead generation for ardel.dev. Still being built, opening here soon.",
  },
  themeLight: { id: "Ganti ke mode terang", en: "Switch to light mode" },
  themeDark: { id: "Ganti ke mode gelap", en: "Switch to dark mode" },
  langSwitch: { id: "Switch to English", en: "Ganti ke Bahasa Indonesia" },
  openMenu: { id: "Buka menu", en: "Open menu" },
  closeMenu: { id: "Tutup menu", en: "Close menu" },
  socials: { id: "Sosial", en: "Socials" },

  latestWork: { id: "Lihat karya\nterbaru", en: "Check out\nlatest work" },
  based: { id: "Bali, Indonesia", en: "Bali, Indonesia" },
  introPara: {
    id: "Membangun antarmuka web yang terasa ringan dan rapi, dari sistem internal perusahaan sampai website klien, dengan bekal backend dan data di belakangnya.",
    en: "Building web interfaces that feel light and precise, from internal company systems to client websites, with backend and data skills behind them.",
  },
  allWork: { id: "Lihat semua karya", en: "View all work" },
  featured: { id: "Karya pilihan", en: "Featured work" },
  featuredSub: { id: "Sariaji Logam · website klien, Next.js", en: "Sariaji Logam · client website, Next.js" },
  stackTitle: { id: "Alat yang saya pakai setiap hari", en: "Tools I use every day" },
  stackShort: { id: "Alat", en: "Stack" },

  bizTitle: { id: "Usahamu belum\npunya website?", en: "Your business has\nno website yet?" },
  bizBody: {
    id: "Cerita dulu kebutuhanmu. Lewat ardel.dev saya membuat website untuk usaha dan brand, dari logo dan desain sampai situs yang live.",
    en: "Tell me what you need. Through ardel.dev I build websites for businesses and brands, from logo and design to a live site.",
  },
  bizCta: { id: "Kunjungi ardel.dev", en: "Visit ardel.dev" },

  contactBig: { id: "Kontak", en: "Contact" },
  contactLine: { id: "Untuk kerja sama, proyek website, atau sekadar menyapa.", en: "For a collaboration, a website project, or just to say hello." },
  copyright: { id: "Hak cipta", en: "Copyright" },
  localTime: { id: "Waktu Bali", en: "Bali time" },

  aboutBio1: {
    id: "Saya Frontend Developer asal Bali dan lulusan Ilmu Komputer Universitas Udayana. Saya suka mengerjakan bagian yang dilihat dan disentuh orang: antarmuka yang responsif, rapi, dan cepat dengan React, Next.js, Vue, dan Tailwind.",
    en: "I'm a Frontend Developer from Bali with a Computer Science degree from Udayana University. I love building the parts people see and touch: responsive, precise, fast interfaces with React, Next.js, Vue, and Tailwind.",
  },
  aboutBio2: {
    id: "Di belakang layar saya juga nyaman dengan Django, Laravel, dan Flask, serta data dan machine learning. Untuk skripsi, saya membangun SariKidung, sistem pengetahuan Kidung Bali berbasis ontologi dengan chatbot.",
    en: "Behind the scenes I'm comfortable with Django, Laravel, and Flask, plus data and machine learning. For my thesis I built SariKidung, an ontology-based knowledge system for Balinese Kidung with a chatbot.",
  },
  graduated: { id: "Lulus", en: "Graduated" },
  gpa: { id: "IPK", en: "GPA" },
  campus: { id: "Kampus", en: "Campus" },
  base: { id: "Basis", en: "Based in" },
  experience: { id: "Pengalaman", en: "Experience" },
  skills: { id: "Keahlian", en: "Skills" },
  awards: { id: "Penghargaan", en: "Awards" },
  openCv: { id: "Buka CV", en: "Open CV" },
  downloadCv: { id: "Unduh CV", en: "Download CV" },

  live: { id: "Live Demo", en: "Live Demo" },
  source: { id: "Kode sumber", en: "Source code" },
  private: { id: "Repositori privat", en: "Private repository" },
  soon: { id: "Sedang dibangun", en: "In progress" },
  illustration: { id: "Ilustrasi", en: "Illustration" },
  goTo: { id: "Ke karya", en: "Go to work" },
  archiveLink: { id: "Semua proyek ada di arsip", en: "Every project is in the archive" },

  contactTitle: { id: "Mari mulai\nproyek bersama", en: "Let's start a\nproject together" },
  fieldName: { id: "Siapa nama Anda?", en: "What's your name?" },
  fieldEmail: { id: "Email Anda?", en: "What's your email?" },
  fieldMessage: { id: "Pesan Anda", en: "Your message" },
  phName: { id: "Nama Anda", en: "Your name" },
  phEmail: { id: "nama@email.com", en: "name@email.com" },
  phMessage: { id: "Ceritakan proyek atau pertanyaan Anda", en: "Tell me about your project or question" },
  errRequired: { id: "Wajib diisi.", en: "This field is required." },
  errEmail: { id: "Format email belum benar, contoh: nama@email.com", en: "That email doesn't look right, e.g. name@email.com" },
  send: { id: "Kirim pesan", en: "Send message" },
  sending: { id: "Mengirim…", en: "Sending…" },
  sent: { id: "Terkirim. Terima kasih, saya akan segera membalas.", en: "Sent. Thank you, I'll reply soon." },
  sendFailed: { id: "Pesan gagal terkirim. Coba lagi, atau email langsung ke", en: "The message didn't send. Try again, or email me directly at" },
  orEmail: { id: "Atau email langsung", en: "Or email directly" },

  backHome: { id: "Kembali ke beranda", en: "Back to home" },
  archiveTitle: { id: "Arsip proyek", en: "Project archive" },
  archiveLead: { id: "Semua proyek dari CV, termasuk yang tidak dipajang di halaman Karya.", en: "Every project from my CV, including the ones not shown on the Work page." },
  onDisplay: { id: "Di halaman Karya", en: "On Work page" },
} satisfies Record<string, L>;

type Key = keyof typeof dict;

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: "id",
  setLang: () => {},
});

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("id");

  useEffect(() => {
    if (localStorage.getItem("lang") === "en") setLangState("en");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = (l: Lang) => {
    localStorage.setItem("lang", l);
    setLangState(l);
  };

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>;
}

/** `t("key")` untuk teks antarmuka, `t(obj)` untuk teks dua bahasa dari data. */
export function useLang() {
  const { lang, setLang } = useContext(LangContext);
  const t = (k: Key | L) => (typeof k === "string" ? dict[k][lang] : k[lang]);
  return { lang, setLang, t };
}
