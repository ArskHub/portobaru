import type { L } from "@/lib/i18n";

export type ArchiveItem = {
  name: string;
  stack: string;
  summary: L;
  /** Repo atau demo. Kosongkan kalau belum ada link publik. */
  href?: string;
  /** Proyek yang juga dipajang di beranda. */
  featured?: boolean;
};

export type ArchiveGroup = { label: L; items: ArchiveItem[] };

/** Daftar lengkap proyek dari CV. */
export const archive: ArchiveGroup[] = [
  {
    label: { id: "Sistem informasi & aplikasi web", en: "Information systems & web apps" },
    items: [
      { name: "SariKidung", stack: "Flask, Python, OWL, Owlready2, SQLite, Bootstrap", featured: true,
        summary: { id: "Sistem manajemen pengetahuan Kidung Bali berbasis ontologi, dengan rekomendasi berbasis aturan, Decision Tree (CART), dan chatbot SariBot.", en: "Ontology-based knowledge management for Balinese Kidung, with rule-based recommendations, a Decision Tree (CART), and the SariBot chatbot." } },
      { name: "Purchase Requests", stack: "React, Vite, Tailwind CSS", href: "https://github.com/ArskHub/Purchase-Requests", featured: true,
        summary: { id: "Internal tool pemesanan stok untuk outlet cabang, dengan validasi keranjang dan alur persetujuan.", en: "Internal stock ordering tool for branch outlets, with cart validation and an approval flow." } },
      { name: "Website Office Route", stack: "Django, Python, JavaScript", href: "https://github.com/ArskHub/officerouteweb", featured: true,
        summary: { id: "Sistem navigasi kantor dengan peta interaktif, panduan rute, dan pencarian lokasi antar ruang dan departemen.", en: "Office navigation with an interactive map, route guidance, and search across rooms and departments." } },
      { name: "SIKAP", stack: "Laravel, PHP, MySQL", href: "https://github.com/ArskHub/sikap-web", featured: true,
        summary: { id: "Sistem informasi kepegawaian dan administrasi: data pegawai, manajemen dokumen, dan alur administratif.", en: "Staff and administration system: employee records, document management, and admin workflows." } },
      { name: "SIMRATEK", stack: "JavaScript, PHP, MySQL", href: "https://github.com/ArskHub/Sistem-Informasi-SIMRATEK", featured: true,
        summary: { id: "Sistem manajemen ruangan dan tempat untuk event kampus, dari pengajuan sampai penjadwalan.", en: "Room and venue management for campus events, from request to scheduling." } },
      { name: "Sariaji Logam", stack: "Next.js, Tailwind CSS", href: "https://sariaji-logam.vercel.app", featured: true,
        summary: { id: "Company profile untuk klien, dikerjakan sebagai pekerjaan lepas.", en: "Company profile for a client, built as freelance work." } },
      { name: "Peduli Hijau", stack: "JavaScript, HTML, CSS",
        summary: { id: "Website kampanye lingkungan untuk mendorong kesadaran dan inisiatif hijau.", en: "Environmental campaign website promoting awareness and green initiatives." } },
      { name: "Website HIMAIF", stack: "HTML, CSS, JavaScript",
        summary: { id: "Website Himpunan Mahasiswa Informatika untuk kegiatan dan komunikasi organisasi.", en: "Website for the Informatics Student Association's activities and communication." } },
      { name: "Quiz Website", stack: "HTML, CSS, JavaScript",
        summary: { id: "Website kuis interaktif dengan penilaian langsung.", en: "Interactive quiz website with instant scoring." } },
    ],
  },
  {
    label: { id: "Data & machine learning", en: "Data & machine learning" },
    items: [
      { name: "GObat", stack: "Python, Random Forest, LLM", href: "https://github.com/ArskHub/medicine-recommendation-system-v2", featured: true,
        summary: { id: "Web app diagnosa 41 jenis penyakit dengan rekomendasi pengobatan, dipadukan chatbot konsultasi berbasis LLM.", en: "Web app that diagnoses 41 diseases with treatment recommendations, paired with an LLM consultation chatbot." } },
      { name: "Emotion Classification, Twitter", stack: "Python, NLP, Jupyter", href: "https://github.com/ArskHub/Text-Classification-for-Emotion-Classification-in-Twitter-Data", featured: true,
        summary: { id: "Klasifikasi teks untuk mengkategorikan emosi pada data Twitter.", en: "Text classification that labels emotions in Twitter data." } },
      { name: "Sistem Rekomendasi Ruangan", stack: "Python, Content-Based Filtering, Face Recognition",
        summary: { id: "Rekomendasi ruangan dengan content-based filtering yang dipadukan pengenalan wajah.", en: "Room recommendations using content-based filtering combined with face recognition." } },
      { name: "Rekomendasi Genre Musik", stack: "Python, Content-Based Filtering",
        summary: { id: "Sistem rekomendasi genre musik berbasis konten.", en: "Content-based music genre recommender." } },
    ],
  },
  {
    label: { id: "Algoritma & struktur data", en: "Algorithms & data structures" },
    items: [
      { name: "Vending Machine Simulation", stack: "Python, Finite State Machine", href: "https://github.com/ArskHub/Sistem-Simulasi-Vending-Machine-Menggunakan-Finite-State-Machine-FSA-", featured: true,
        summary: { id: "Simulasi operasi vending machine dengan pendekatan Finite State Machine.", en: "Vending machine operation simulated as a Finite State Machine." } },
      { name: "CYK Parsing", stack: "Python, Context-Free Grammar", href: "https://github.com/ArskHub/CYK-Parsing",
        summary: { id: "Algoritma CYK untuk analisis sintaksis dengan Context-Free Grammar.", en: "CYK algorithm for syntax analysis with a Context-Free Grammar." } },
      { name: "Algorithm Design & Analysis", stack: "Java", href: "https://github.com/ArskHub/Coding_DAA",
        summary: { id: "Program analisis dan perancangan algoritma dengan berbagai teknik optimasi.", en: "Algorithm design and analysis programs using various optimisation techniques." } },
      { name: "Floyd-Warshall Shortest Path", stack: "Struktur Data",
        summary: { id: "Algoritma Floyd-Warshall untuk mencari lintasan terpendek pada graf.", en: "Floyd-Warshall algorithm for shortest paths in a graph." } },
      { name: "Stack Programming", stack: "Multi-bahasa",
        summary: { id: "Implementasi struktur data stack di beberapa bahasa pemrograman.", en: "Stack data structure implemented in several languages." } },
    ],
  },
  {
    label: { id: "Lainnya", en: "Other" },
    items: [
      { name: "OOPPBO E-commerce", stack: "Java, OOP",
        summary: { id: "Aplikasi e-commerce dengan konsep pemrograman berorientasi objek.", en: "E-commerce app built with object-oriented programming." } },
      { name: "Email Sender Program", stack: "Python",
        summary: { id: "Program otomatisasi pengiriman email.", en: "Automated email sending program." } },
      { name: "Portfolio Website (versi awal)", stack: "HTML, Bootstrap, JavaScript", href: "https://github.com/ArskHub/Portfolio-ARDI",
        summary: { id: "Website portofolio pribadi versi pertama.", en: "First version of the personal portfolio website." } },
    ],
  },
];
