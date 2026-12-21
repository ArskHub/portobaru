"use client";

import { useEffect } from "react";
import { gsap } from "gsap";

const MAG = "[data-magnetic], a.glass, a.pill";

/** Teks diacak "-x" lalu tersusun lagi, seperti ScrambleText di portfolio lama. */
const running = new WeakSet<Node>();
function scramble(el: HTMLElement) {
  // ubah nilai node teks milik React (bukan menggantinya) supaya ganti bahasa tetap jalan
  const node = el.firstChild;
  if (!node || node.nodeType !== Node.TEXT_NODE || running.has(node)) return;
  running.add(node);
  const text = node.nodeValue ?? "";
  const chars = "-x";
  const t0 = performance.now();
  el.style.minWidth = `${el.getBoundingClientRect().width}px`; // lebar tetap, tidak goyang
  el.style.display = "inline-block";
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / 800);
    const shown = Math.floor(text.length * (1 - (1 - p) ** 3));
    node.nodeValue =
      p < 1 ? text.replace(/\S/g, (c, i) => (i < shown ? c : chars[(Math.random() * chars.length) | 0])) : text;
    if (p < 1) requestAnimationFrame(step);
    else {
      running.delete(node);
      el.style.minWidth = el.style.display = "";
    }
  };
  requestAnimationFrame(step);
}

/** Efek mouse portfolio lama (kode GSAP yang sama): titik + cincin kuning, tombol magnet, teks acak. */
export function Cursor() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let mag: HTMLElement | null = null;

    const release = (el: HTMLElement) => gsap.to(el, { x: 0, y: 0, ease: "elastic.out(1,0.4)", duration: 1.5 });
    const move = (e: PointerEvent) => {
      // persis versi lama: gsap.to(".cursor", { x, y, stagger: 0.05 })
      gsap.to(".cursor", { x: e.clientX, y: e.clientY, stagger: 0.05 });
      if (still) return;
      const t = (e.target as Element).closest<HTMLElement>(MAG);
      if (mag && mag !== t) release(mag);
      mag = t;
      if (!mag) return;
      // Magentic lama: (posisi relatif − 0,5) × kekuatan, power2.out 1 dtk
      const k = Number(mag.dataset.magnetic) || 50;
      const b = mag.getBoundingClientRect();
      const mx = ((e.clientX - b.left) / mag.offsetWidth - 0.5) * k;
      const my = ((e.clientY - b.top) / mag.offsetHeight - 0.5) * k;
      gsap.to(mag, { x: mx, y: my, ease: "power2.out", duration: 1 });
    };
    const over = (e: PointerEvent) => {
      if (still) return;
      const host = (e.target as Element).closest<HTMLElement>("a, button");
      const from = e.relatedTarget as Node | null;
      if (!host || (from && host.contains(from))) return;
      host.querySelectorAll<HTMLElement>("[data-scramble]").forEach(scramble);
    };
    const hide = () => {
      if (mag) release(mag);
      mag = null;
    };

    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerleave", hide);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <>
      <div className="cursor cursor-dot" aria-hidden />
      <div className="cursor cursor-ring" aria-hidden />
    </>
  );
}
