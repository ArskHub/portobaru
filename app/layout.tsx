import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import GoogleAnalytics from "@/app/GoogleAnalytics";
import { links, profile, socials, business } from "@/data/data";
import { LangProvider } from "@/lib/i18n";
import { Cursor } from "@/components/site/cursor";
import "./globals.css";

const satoshi = localFont({
  src: "../font/satoshi/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ardee.dev";
const description =
  "Putu Ardi Sudarmika, Frontend Developer asal Bali. React, Next.js, Vue, dan Tailwind, dengan bekal backend Django, Laravel, dan data/ML.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Putu Ardi Sudarmika · Frontend Developer",
    template: "%s · Ardee",
  },
  description,
  keywords: ["Putu Ardi Sudarmika", "Frontend Developer Bali", "React Developer Indonesia", "Next.js", "ardel.dev"],
  authors: [{ name: profile.name, url: links.github }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    alternateLocale: "en_US",
    url: siteUrl,
    siteName: "Ardee",
    title: "Putu Ardi Sudarmika · Frontend Developer",
    description,
  },
  twitter: { card: "summary_large_image", creator: "@ardisdrmkaaa" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.shortName,
  jobTitle: profile.role,
  url: siteUrl,
  email: links.email,
  address: { "@type": "PostalAddress", addressLocality: "Bali", addressCountry: "ID" },
  alumniOf: { "@type": "CollegeOrUniversity", name: profile.university },
  sameAs: [...socials.map((s) => s.href), business.url],
};

// Tema dipasang sebelum halaman tampil supaya tidak berkedip.
// ?theme=light|dark memaksa tema, ?motion=off mematikan animasi masuk (berguna untuk berbagi atau screenshot).
const themeScript = `document.documentElement.classList.add("js");try{var q=new URLSearchParams(location.search);if(q.get("motion")==="off")document.documentElement.dataset.motion="off";var t=q.get("theme")||localStorage.getItem("theme");if(t==="dark")document.documentElement.classList.add("dark")}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={satoshi.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <GoogleAnalytics />
      </head>
      <body className="font-sans">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }} />
        <LangProvider>{children}</LangProvider>
        <Cursor />
      </body>
    </html>
  );
}
