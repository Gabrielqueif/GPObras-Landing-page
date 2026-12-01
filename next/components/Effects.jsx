"use client";
import { useEffect } from "react";

// Brilho do hero acompanha o ponteiro.
export default function Effects() {
  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero) return;
    const move = (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--gx", ((e.clientX - r.left) / r.width) * 100 + "%");
      hero.style.setProperty("--gy", ((e.clientY - r.top) / r.height) * 100 + "%");
    };
    hero.addEventListener("pointermove", move);
    return () => hero.removeEventListener("pointermove", move);
  }, []);
  return null;
}
