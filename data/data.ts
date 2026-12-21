import type { L } from "@/lib/i18n";

export const links = {
  home: "/",
  work: "/work",
  about: "/about",
  contact: "/contact",
  archive: "/archive",
  /** Ganti dengan URL dashboard/demo AI agent kalau sudah jadi. */
  agents: "/agents",
  email: "ardisudarmika94@gmail.com",
  emailHref: "mailto:ardisudarmika94@gmail.com",
  /** Timpa public/cv.pdf untuk memperbarui CV. */
  cv: "/cv.pdf",
  github: "https://github.com/ArskHub",
  linkedin: "https://www.linkedin.com/in/putu-ardi-sudarmika/",
  twitter: "https://x.com/ardisdrmkaaa",
  instagram: "https://www.instagram.com/ardiiweee/",
  youtube: "https://www.youtube.com/@ardiskachannel",
};

/** Bisnis jasa pembuatan website. */
export const business = {
  name: "ardel.dev",
  url: "https://ardeldev.vercel.app",
  instagram: "https://www.instagram.com/ardel.dev/",
  instagramHandle: "@ardel.dev",
  /** Screenshot halaman ardel.dev di /public/img/. */
  image: "/img/ardeldev.png",
};

export type Social = { name: string; href: string };

/** Satu sumber untuk semua link sosial pribadi. */
export const socials: Social[] = [
  { name: "LinkedIn", href: links.linkedin },
  { name: "GitHub", href: links.github },
  { name: "Instagram", href: links.instagram },
  { name: "X", href: links.twitter },
  { name: "YouTube", href: links.youtube },
];

export const profile = {
  name: "Putu Ardi Sudarmika",
  shortName: "Ardee",
  role: "Frontend Developer",
  location: "Bali, Indonesia",
  university: "Universitas Udayana",
  degree: { id: "S.Kom. Ilmu Komputer", en: "B.Sc. Computer Science" } as L,
  graduationYear: "2026",
  gpa: "3.88 / 4.00",
};

export type Experience = {
  role: string;
  org: string;
  period: L;
  detail: L;
};

export const experiences: Experience[] = [
  {
    role: "Frontend Developer",
    // TODO: isi nama perusahaan dan bulan mulai, mis. "PT Contoh, Denpasar"
    org: "",
    period: { id: "Sekarang", en: "Present" },
    detail: {
      id: "Membangun antarmuka web yang cepat dan rapi untuk produk perusahaan.",
      en: "Building fast, well-crafted web interfaces for the company's products.",
    },
  },
  {
    role: "Founder & Web Developer",
    org: "ardel.dev, Bali",
    period: { id: "Sekarang", en: "Present" },
    detail: {
      id: "Membangun website dan solusi UI/UX untuk klien, dari branding dan logo sampai implementasi front-end.",
      en: "Building websites and UI/UX for clients, from branding and logo to front-end implementation.",
    },
  },
  {
    role: "Junior Data Scientist, Internship",
    org: "PT Vinix Seven Aurum, Yogyakarta (Remote)",
    period: { id: "Feb – Jun 2025", en: "Feb – Jun 2025" },
    detail: {
      id: "Pembersihan dan prapemrosesan data, model prediktif dengan Python, serta visualisasi untuk tim lintas fungsi.",
      en: "Data cleaning and preprocessing, predictive models in Python, and visualisation for cross-functional teams.",
    },
  },
  {
    role: "Web Developer, Academic Internship",
    org: "FMIPA, Universitas Udayana, Bali",
    period: { id: "Mar – Agu 2024", en: "Mar – Aug 2024" },
    detail: {
      id: "Sistem manajemen kepegawaian berbasis Laravel: data pegawai, dokumen, dan alur administrasi.",
      en: "A Laravel staff management system: employee records, documents, and admin workflows.",
    },
  },
  {
    role: "Platform & Web Developer, Internship",
    org: "PT Maleo Edukasi Teknologi, Tangsel (Remote)",
    period: { id: "Sep – Des 2022", en: "Sep – Dec 2022" },
    detail: {
      id: "Sistem navigasi kantor berbasis Django dengan peta interaktif, panduan rute, dan pencarian lokasi.",
      en: "A Django office navigation system with an interactive map, route guidance, and location search.",
    },
  },
];

export const awards: L[] = [
  { id: "Best Performance Award, STACK Student Innovation Centre (2023)", en: "Best Performance Award, STACK Student Innovation Centre (2023)" },
  { id: "Finalis National Data Science Tournament (2024)", en: "Finalist, National Data Science Tournament (2024)" },
  { id: "Juara 3 PKM-KC, Program Kreativitas Mahasiswa (2024)", en: "3rd place, PKM-KC Student Creativity Program (2024)" },
  { id: "Golden Ticket Award, MSIB Batch 7, PT Maleo Edukasi Teknologi (2024)", en: "Golden Ticket Award, MSIB Batch 7, PT Maleo Edukasi Teknologi (2024)" },
];

export type SkillGroup = { label: L; items: string[] };

export const skillGroups: SkillGroup[] = [
  { label: { id: "Frontend", en: "Frontend" }, items: ["React.js", "Next.js", "Vue.js", "TypeScript", "JavaScript", "Tailwind CSS", "HTML", "CSS"] },
  { label: { id: "Backend", en: "Backend" }, items: ["Django", "Laravel", "Flask", "REST API", "Python", "PHP"] },
  { label: { id: "Database", en: "Database" }, items: ["MySQL", "PostgreSQL", "SQLite"] },
  { label: { id: "Data & ML", en: "Data & ML" }, items: ["Data cleaning", "Predictive modeling", "Data visualization"] },
  { label: { id: "Desain & alat", en: "Design & tools" }, items: ["Figma", "Photoshop", "Git", "GitHub"] },
];
