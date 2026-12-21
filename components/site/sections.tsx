"use client";

import { useEffect } from "react";

/** Memberi kelas `in` pada tiap `.fp` yang sedang tampil (memicu logo alat terlempar masuk). */
export function Sections() {
  useEffect(() => {
    const secs = document.querySelectorAll<HTMLElement>(".fp");
    if (document.documentElement.dataset.motion === "off") {
      secs.forEach((s) => s.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("in", e.isIntersecting)), { threshold: 0.4 });
    secs.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
  return null;
}
