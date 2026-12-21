"use client";

import ReactFullpage from "@fullpage/react-fullpage";
import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(CustomEase);
const ease = CustomEase.create("ardee", "M0,0 C0.52,0.01 0.16,1 1,1 ");

type Section = { item: HTMLElement; index: number };

/**
 * Scroll satu layar per gulir, persis portfolio lama (fullPage.js + GSAP):
 * kecepatan 1300 ms, kurva cubic-bezier(.70,0,.30,1), isi `.anime` naik/turun 30vh berurutan.
 * Di bawah 768px kembali ke scroll biasa.
 */
export function FullPage({ children, stagger = 0.1, onLeave }: { children: React.ReactNode; stagger?: number; onLeave?: (index: number) => void }) {
  return (
    <ReactFullpage
      licenseKey="gplv3-license"
      credits={{ enabled: false }}
      scrollingSpeed={1300}
      easingcss3="cubic-bezier(.70,0,.30,1)"
      responsiveWidth={768}
      scrollOverflow={false}
      verticalCentered={false}
      onLeave={(_: Section, destination: Section, direction: string) => {
        onLeave?.(destination.index);
        const down = direction === "down";
        const els = destination.item.querySelectorAll(".anime");
        if (!els.length || document.documentElement.dataset.motion === "off") return;
        gsap.fromTo(
          els,
          { y: down ? "30vh" : "-30vh" },
          { y: "0vh", duration: 1.1, delay: 0.3, stagger: down ? stagger : -stagger * 0.8, ease },
        );
      }}
      render={() => <ReactFullpage.Wrapper>{children}</ReactFullpage.Wrapper>}
    />
  );
}
