import Link from "next/link";

export const metadata = { title: "Halaman tidak ditemukan" };

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center px-5 text-center">
      <p className="label">404</p>
      <h1 className="mt-4 text-[clamp(44px,8vw,96px)] font-semibold leading-none tracking-[-0.038em]">Nyasar<span className="dot">.</span></h1>
      <p className="mt-6 max-w-md text-[18px] text-ink-2">
        Halaman yang kamu cari tidak ada. This page doesn&apos;t exist.
      </p>
      <Link href="/" className="pill pill-solid mt-10">
        Kembali ke beranda
      </Link>
    </main>
  );
}
