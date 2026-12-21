import type { Metadata } from "next";
import { Agents } from "@/components/site/agents";

export const metadata: Metadata = {
  title: "AI Agent",
  description: "AI agent buatan Putu Ardi Sudarmika untuk konten, desain, riset, dan ardel.dev.",
};

export default function Page() {
  return <Agents />;
}
