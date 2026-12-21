import type { Metadata } from "next";
import { Archive } from "@/components/site/archive";

export const metadata: Metadata = {
  title: "Arsip proyek",
  description: "Daftar lengkap proyek Putu Ardi Sudarmika, dari aplikasi web sampai machine learning.",
};

export default function Page() {
  return <Archive />;
}
