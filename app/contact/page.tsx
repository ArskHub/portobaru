import type { Metadata } from "next";
import { Contact } from "@/components/site/contact";

export const metadata: Metadata = {
  title: "Kontak",
  description: "Hubungi Putu Ardi Sudarmika untuk kerja sama atau proyek website.",
};

export default function Page() {
  return <Contact />;
}
