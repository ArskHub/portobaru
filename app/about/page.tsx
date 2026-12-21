import type { Metadata } from "next";
import { About } from "@/components/site/about";

export const metadata: Metadata = {
  title: "Tentang",
  description: "Putu Ardi Sudarmika, Frontend Developer asal Bali: pengalaman, keahlian, dan penghargaan.",
};

export default function Page() {
  return <About />;
}
