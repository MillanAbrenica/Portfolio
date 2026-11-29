"use client";
import { useEffect } from "react";

// Cursor spotlight on cards + scroll reveal.
export default function Effects() {
  useEffect(() => {
    const move = (e) => {
      const card = e.target.closest?.(".card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", move);

    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => en.isIntersecting && (en.target.classList.add("in"), io.unobserve(en.target))),
      { threshold: 0.12 }
    );
    document.documentElement.classList.add("js");
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    // Safety net: never leave content hidden.
    const failsafe = setTimeout(() => document.querySelectorAll(".reveal").forEach((el) => el.classList.add("in")), 3000);
    return () => {
      document.removeEventListener("pointermove", move);
      io.disconnect();
      clearTimeout(failsafe);
    };
  }, []);
  return null;
}
