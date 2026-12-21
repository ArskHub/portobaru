import type { L } from "@/lib/i18n";

export type Project = {
  /** Kunci unik, juga dipakai untuk memilih ilustrasi di components/site/projectArt.tsx */
  slug: string;
  title: string;
  /** Jenis proyek, satu-dua kata. */
  kind: L;
  stack: string;
  summary: L;
  /** Link repo. Kosongkan kalau repo-nya private. */
  link?: string;
  /** Link demo langsung. */
  demo?: string;
  isPrivate?: boolean;
  /**
   * Screenshot asli (rasio 16:10) di /public/img/projects/.
   * Kosongkan untuk memakai ilustrasi garis bawaan.
   */
  image?: string;
};

/**
 * Koleksi yang dipajang di beranda, urut sesuai nomor plat (No. 01, 02, ...).
 * Tambah/kurangi di sini, semuanya ikut menyesuaikan.
 */
export const projects: Project[] = [
  {
    slug: "sariaji-logam",
    title: "Sariaji Logam",
    kind: { id: "Website klien", en: "Client website" },
    stack: "Next.js · Tailwind CSS",
    summary: {
      id: "Company profile untuk bengkel las dan konstruksi baja, lengkap dengan layanan, galeri, dan tombol order via WhatsApp.",
      en: "Company profile for a welding and steel construction workshop, with services, gallery, and WhatsApp ordering.",
    },
    link: "https://github.com/ArskHub/SariajiLogam",
    demo: "https://sariaji-logam.vercel.app",
  },
  {
    slug: "sarikidung",
    title: "SariKidung",
    kind: { id: "Skripsi", en: "Thesis" },
    stack: "Flask · OWL Ontology · Decision Tree · LLM",
    summary: {
      id: "Sistem pengetahuan Kidung Bali berbasis ontologi, dengan rekomendasi Decision Tree (CART) dan chatbot SariBot.",
      en: "Ontology-based knowledge system for Balinese Kidung, with Decision Tree (CART) recommendations and the SariBot chatbot.",
    },
    isPrivate: true,
  },
  {
    slug: "purchase-requests",
    title: "Purchase Requests",
    kind: { id: "Internal tool", en: "Internal tool" },
    stack: "React · Vite · Tailwind CSS",
    summary: {
      id: "Pemesanan stok untuk outlet cabang, dengan validasi keranjang dan alur persetujuan.",
      en: "Stock ordering for branch outlets, with cart validation and an approval flow.",
    },
    link: "https://github.com/ArskHub/Purchase-Requests",
  },
  {
    slug: "officeroute",
    title: "Office Route",
    kind: { id: "Navigasi kantor", en: "Office navigation" },
    stack: "Django · Python · PostgreSQL",
    summary: {
      id: "Peta interaktif kantor dengan panduan rute dan pencarian lokasi antar ruang dan departemen.",
      en: "Interactive office map with route guidance and room-to-room location search.",
    },
    link: "https://github.com/ArskHub/officerouteweb",
  },
  {
    slug: "sikap",
    title: "SIKAP",
    kind: { id: "Sistem kepegawaian", en: "HR system" },
    stack: "Laravel · PHP · MySQL",
    summary: {
      id: "Data pegawai, manajemen dokumen, dan alur administrasi untuk FMIPA Universitas Udayana.",
      en: "Staff records, document management, and admin workflows for FMIPA, Udayana University.",
    },
    link: "https://github.com/ArskHub/sikap-web",
  },
  {
    slug: "simratek",
    title: "SIMRATEK",
    kind: { id: "Manajemen ruangan", en: "Room booking" },
    stack: "JavaScript · PHP · MySQL",
    summary: {
      id: "Pengajuan dan penjadwalan ruangan untuk event kampus.",
      en: "Room requests and scheduling for campus events.",
    },
    link: "https://github.com/ArskHub/Sistem-Informasi-SIMRATEK",
  },
  {
    slug: "gobat",
    title: "GObat",
    kind: { id: "Machine learning", en: "Machine learning" },
    stack: "Python · Random Forest · LLM",
    summary: {
      id: "Diagnosa 41 penyakit dari gejala, dengan rekomendasi pengobatan dan chatbot konsultasi.",
      en: "Diagnoses 41 diseases from symptoms, with treatment recommendations and a consultation chatbot.",
    },
    link: "https://github.com/ArskHub/medicine-recommendation-system-v2",
  },
  {
    slug: "emotion",
    title: "Emotion Classifier",
    kind: { id: "NLP", en: "NLP" },
    stack: "Python · NLP · Jupyter",
    summary: {
      id: "Klasifikasi emosi pada data Twitter.",
      en: "Emotion classification on Twitter data.",
    },
    link: "https://github.com/ArskHub/Text-Classification-for-Emotion-Classification-in-Twitter-Data",
  },
  {
    slug: "vending",
    title: "Vending Machine FSA",
    kind: { id: "Simulasi", en: "Simulation" },
    stack: "Python · Finite State Machine",
    summary: {
      id: "Simulasi vending machine dengan pendekatan Finite State Machine.",
      en: "Vending machine simulation built as a Finite State Machine.",
    },
    link: "https://github.com/ArskHub/Sistem-Simulasi-Vending-Machine-Menggunakan-Finite-State-Machine-FSA-",
  },
];
