import type { Metadata } from "next";
import { Work } from "@/components/site/work";

export const metadata: Metadata = {
  title: "Karya",
  description: "Sembilan karya pilihan Putu Ardi Sudarmika, dari website klien sampai machine learning.",
};

export default function Page() {
  return <Work />;
}
