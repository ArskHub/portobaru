/**
 * Ilustrasi garis untuk proyek yang belum punya screenshot.
 * Satu gaya: garis tinta 2px, aksen mustard, arsiran tipis untuk bidang.
 * Ganti dengan screenshot asli lewat field `image` di data/projects.ts.
 */

const ink = "var(--ink)";
const soft = "var(--ink-3)";
const acc = "var(--mustard)";

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 1200 750" role="img" aria-label={label} className="h-full w-full" fontFamily="inherit">
      <defs>
        <pattern id="hatch" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="10" stroke={soft} strokeOpacity="0.35" strokeWidth="1.2" />
        </pattern>
        <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
          <path d="M0 0 10 5 0 10z" fill={ink} />
        </marker>
      </defs>
      <g fill="none" stroke={ink} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
    </svg>
  );
}

const T = (p: { x: number; y: number; s?: number; c?: string; w?: number; children: React.ReactNode; a?: "middle" | "start" }) => (
  <text x={p.x} y={p.y} fontSize={(p.s ?? 22) * 1.3} fill={p.c ?? ink} stroke="none" fontWeight={p.w ?? 500} textAnchor={p.a ?? "start"}>
    {p.children}
  </text>
);

function Kidung() {
  const nodes = [
    { x: 300, y: 200, l: "Pupuh" },
    { x: 900, y: 190, l: "Upacara" },
    { x: 250, y: 520, l: "Makna" },
    { x: 940, y: 530, l: "Lirik" },
    { x: 600, y: 120, l: "Kategori" },
  ];
  return (
    <Frame label="Graf ontologi Kidung Bali dengan chatbot SariBot">
      {nodes.map((n) => (
        <g key={n.l}>
          <line x1="600" y1="375" x2={n.x} y2={n.y} strokeDasharray="2 8" stroke={soft} />
          <rect x={n.x - 85} y={n.y - 32} width="170" height="64" rx="32" fill="var(--ground)" />
          <T x={n.x} y={n.y + 8} a="middle">{n.l}</T>
        </g>
      ))}
      <circle cx="600" cy="375" r="92" fill="url(#hatch)" />
      <circle cx="600" cy="375" r="92" stroke={acc} strokeWidth="3" />
      <T x={600} y={385} a="middle" s={30} w={700}>Kidung</T>
      <path d="M780 610h300a24 24 0 0 1 24 24v40a24 24 0 0 1-24 24H830l-30 22v-22h-20a24 24 0 0 1-24-24v-40a24 24 0 0 1 24-24z" fill="var(--ground)" />
      <T x={800} y={662} s={20}>SariBot: Pupuh Ginada…</T>
    </Frame>
  );
}

function Purchase() {
  return (
    <Frame label="Alur permintaan stok: daftar barang, keranjang, persetujuan">
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <rect x="120" y={150 + i * 110} width="460" height="80" rx="18" fill="var(--ground)" />
          <rect x="146" y={172 + i * 110} width="36" height="36" rx="8" fill="url(#hatch)" />
          <line x1="204" y1={182 + i * 110} x2={330 + i * 30} y2={182 + i * 110} />
          <line x1="204" y1={204 + i * 110} x2="290" y2={204 + i * 110} stroke={soft} />
          <rect x="450" y={170 + i * 110} width="104" height="40" rx="20" />
          <T x={502} y={198 + i * 110} a="middle" s={20}>– {i + 2} +</T>
        </g>
      ))}
      <path d="M610 375h110" markerEnd="url(#arrow)" />
      <rect x="750" y="230" width="330" height="290" rx="26" fill="var(--ground)" />
      <T x={780} y={285} s={24} w={700}>Permintaan #128</T>
      <line x1="780" y1="320" x2="1050" y2="320" stroke={soft} />
      <line x1="780" y1="360" x2="990" y2="360" stroke={soft} />
      <circle cx="915" cy="440" r="44" stroke={acc} strokeWidth="3" />
      <path d="M893 440l16 16 30-32" stroke={acc} strokeWidth="4" />
    </Frame>
  );
}

function Route() {
  return (
    <Frame label="Denah kantor dengan rute dari lobi ke ruang rapat">
      <rect x="110" y="110" width="980" height="530" rx="12" />
      <path d="M110 330h300M410 110v170M410 330v310M700 110v250M700 410v230M700 360h390M410 470h120M580 470h120" />
      <rect x="120" y="120" width="280" height="200" fill="url(#hatch)" stroke="none" />
      <T x={140} y={300} s={20} c={soft}>Lobi</T>
      <T x={430} y={300} s={20} c={soft}>HR</T>
      <T x={720} y={340} s={20} c={soft}>Ruang Rapat</T>
      <T x={720} y={620} s={20} c={soft}>IT</T>
      <path d="M260 220 V400 H560 V250 H890 V230" stroke={acc} strokeWidth="5" strokeDasharray="1 14" />
      <circle cx="260" cy="220" r="12" fill={ink} />
      <path d="M890 160a34 34 0 0 1 34 34c0 30-34 62-34 62s-34-32-34-62a34 34 0 0 1 34-34z" fill="var(--ground)" stroke={acc} strokeWidth="3" />
      <circle cx="890" cy="194" r="10" fill={acc} stroke="none" />
    </Frame>
  );
}

function Sikap() {
  return (
    <Frame label="Data pegawai dan tumpukan dokumen administrasi">
      <rect x="110" y="130" width="600" height="500" rx="20" fill="var(--ground)" />
      <line x1="110" y1="200" x2="710" y2="200" />
      <T x={140} y={177} s={20} w={700}>Pegawai</T>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx="160" cy={250 + i * 78} r="20" fill="url(#hatch)" />
          <line x1="200" y1={244 + i * 78} x2={360 + (i % 3) * 40} y2={244 + i * 78} />
          <line x1="200" y1={264 + i * 78} x2="300" y2={264 + i * 78} stroke={soft} />
          <rect x="560" y={236 + i * 78} width="110" height="30" rx="15" stroke={i === 1 ? acc : soft} />
        </g>
      ))}
      {[2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${790 + i * 26} ${170 + i * 30}) rotate(${(i - 1) * 4})`}>
          <path d="M0 0h220l60 60v300H0z" fill="var(--ground)" />
          <path d="M220 0v60h60" />
          {i === 0 && [100, 140, 180, 220].map((y) => <line key={y} x1="34" y1={y} x2={y === 220 ? 150 : 240} y2={y} stroke={soft} />)}
        </g>
      ))}
    </Frame>
  );
}

function Simratek() {
  const booked = [
    [0, 1, 2], [1, 3, 1], [2, 0, 2], [3, 2, 2], [4, 4, 1], [2, 4, 1],
  ];
  return (
    <Frame label="Jadwal pemakaian ruangan untuk event kampus">
      <T x={150} y={150} s={24} w={700}>Aula Utama · Minggu ini</T>
      {["Sen", "Sel", "Rab", "Kam", "Jum"].map((d, i) => (
        <T key={d} x={240 + i * 180} y={215} s={18} c={soft}>{d}</T>
      ))}
      {[0, 1, 2, 3, 4, 5].map((r) => (
        <line key={r} x1="150" y1={240 + r * 76} x2="1080" y2={240 + r * 76} stroke={soft} strokeOpacity="0.5" />
      ))}
      {booked.map(([d, h, len], i) => (
        <rect
          key={i}
          x={226 + d * 180}
          y={248 + h * 76}
          width="160"
          height={len * 76 - 16}
          rx="14"
          fill={i === 3 ? "none" : "url(#hatch)"}
          stroke={i === 3 ? acc : ink}
          strokeWidth={i === 3 ? 3 : 2}
        />
      ))}
      <T x={600} y={444} s={18} w={700} c="var(--mustard)">Diajukan</T>
    </Frame>
  );
}

function Gobat() {
  const sym = ["Demam", "Batuk", "Pusing", "Mual"];
  return (
    <Frame label="Gejala diproses Random Forest menjadi diagnosa dan rekomendasi">
      {sym.map((s, i) => (
        <g key={s}>
          <rect x="110" y={170 + i * 110} width="200" height="64" rx="32" fill="var(--ground)" />
          <T x={210} y={210 + i * 110} a="middle">{s}</T>
          <path d={`M310 ${202 + i * 110} C 400 ${202 + i * 110}, 420 375, 500 375`} stroke={soft} />
        </g>
      ))}
      {[[560, 300], [560, 450], [660, 250], [660, 350], [660, 420], [660, 500]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="14" fill={i < 2 ? "url(#hatch)" : "none"} />
      ))}
      <path d="M500 375 560 300M500 375 560 450M560 300 660 250M560 300 660 350M560 450 660 420M560 450 660 500" />
      <path d="M680 350h90" markerEnd="url(#arrow)" />
      <rect x="800" y="230" width="300" height="250" rx="26" fill="var(--ground)" stroke={acc} strokeWidth="3" />
      <T x={830} y={285} s={18} c={soft}>Diagnosa</T>
      <T x={830} y={330} s={30} w={700}>Influenza</T>
      <line x1="830" y1="380" x2="1060" y2="380" stroke={soft} />
      <line x1="830" y1="420" x2="1000" y2="420" stroke={soft} />
    </Frame>
  );
}

function Emotion() {
  const rows = [
    { e: "senang", w: 0.72 },
    { e: "marah", w: 0.38 },
    { e: "sedih", w: 0.55 },
    { e: "takut", w: 0.22 },
  ];
  return (
    <Frame label="Tweet diberi label emosi beserta distribusinya">
      {rows.slice(0, 3).map((r, i) => (
        <g key={r.e}>
          <rect x="110" y={150 + i * 150} width="520" height="120" rx="22" fill="var(--ground)" />
          <circle cx="160" cy={196 + i * 150} r="22" fill="url(#hatch)" />
          <line x1="200" y1={190 + i * 150} x2={500 - i * 40} y2={190 + i * 150} />
          <line x1="200" y1={222 + i * 150} x2="420" y2={222 + i * 150} stroke={soft} />
          <rect x="510" y={160 + i * 150} width="100" height="34" rx="17" stroke={i === 0 ? acc : soft} />
          <T x={560} y={184 + i * 150} s={17} a="middle">{r.e}</T>
        </g>
      ))}
      {rows.map((r, i) => (
        <g key={r.e}>
          <T x={720} y={210 + i * 100} s={20}>{r.e}</T>
          <rect x="820" y={186 + i * 100} width={280 * r.w} height="32" rx="8" fill={i === 0 ? "none" : "url(#hatch)"} stroke={i === 0 ? acc : ink} strokeWidth={i === 0 ? 3 : 2} />
        </g>
      ))}
    </Frame>
  );
}

function Vending() {
  const st = [
    { x: 220, y: 375, l: "Idle" },
    { x: 520, y: 200, l: "Koin" },
    { x: 820, y: 200, l: "Pilih" },
    { x: 980, y: 480, l: "Keluar" },
  ];
  return (
    <Frame label="Diagram state vending machine">
      <path d="M300 340 440 240" markerEnd="url(#arrow)" />
      <path d="M610 200H720" markerEnd="url(#arrow)" />
      <path d="M870 270 940 400" markerEnd="url(#arrow)" />
      <path d="M890 520C 700 640, 400 600, 270 450" markerEnd="url(#arrow)" />
      <path d="M520 110c-60-70 60-70 10 0" markerEnd="url(#arrow)" />
      {st.map((s, i) => (
        <g key={s.l}>
          <circle cx={s.x} cy={s.y} r="84" fill={i === 0 ? "url(#hatch)" : "var(--ground)"} stroke={i === 2 ? acc : ink} strokeWidth={i === 2 ? 3 : 2} />
          {i === 0 && <circle cx={s.x} cy={s.y} r="72" />}
          <T x={s.x} y={s.y + 9} a="middle" s={26} w={700}>{s.l}</T>
        </g>
      ))}
      <T x={350} y={270} s={18} c={soft}>+ koin</T>
      <T x={620} y={180} s={18} c={soft}>saldo cukup</T>
      <T x={560} y={640} s={18} c={soft}>kembalian</T>
    </Frame>
  );
}

function Sariaji() {
  return (
    <Frame label="Kanopi dan pagar besi dengan titik las">
      <path d="M150 250 L600 140 L1050 250" />
      <path d="M190 240v360M1010 240v360" />
      <rect x="150" y="250" width="900" height="26" rx="6" fill="url(#hatch)" />
      {Array.from({ length: 15 }, (_, i) => (
        <line key={i} x1={260 + i * 50} y1="380" x2={260 + i * 50} y2="600" stroke={i % 3 ? soft : ink} />
      ))}
      <path d="M230 380h740M230 600h740" />
      <path d="M230 490h740" stroke={soft} />
      <circle cx="760" cy="380" r="10" fill={acc} stroke="none" />
      <path d="M760 352v-30M782 360l20-22M738 360l-20-22M790 380h28" stroke={acc} strokeWidth="3" />
      <T x={230} y={665} s={20} c={soft}>Kanopi · Pagar · Las</T>
    </Frame>
  );
}

const art: Record<string, () => JSX.Element> = {
  "sariaji-logam": Sariaji,
  sarikidung: Kidung,
  "purchase-requests": Purchase,
  officeroute: Route,
  sikap: Sikap,
  simratek: Simratek,
  gobat: Gobat,
  emotion: Emotion,
  vending: Vending,
};

export function ProjectArt({ slug }: { slug: string }) {
  const A = art[slug];
  return A ? <A /> : null;
}
