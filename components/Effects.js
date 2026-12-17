"use client";
import { useEffect } from "react";

// Scroll reveal, reading progress bar, nav state, and active section link.
export default function Effects() {
  useEffect(() => {
    const header = document.querySelector(".nav");
    const bar = document.querySelector(".progress i");
    const links = [...document.querySelectorAll('.nav .links a[href^="#"]')];
    const sections = links
      .map((a) => document.querySelector(a.getAttribute("href")))
      .filter(Boolean);

    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY || 0;
      header?.classList.toggle("scrolled", y > 8);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    // Soft spotlight that follows the pointer across the backdrop.
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let px = 0, py = 0, praf = 0;
    const paintSpot = () => {
      praf = 0;
      const root = document.documentElement.style;
      root.setProperty("--mx", `${px}px`);
      root.setProperty("--my", `${py}px`);
    };
    const onPointer = (e) => {
      px = e.clientX;
      py = e.clientY;
      if (!praf) praf = requestAnimationFrame(paintSpot);
    };
    if (!reduced) window.addEventListener("pointermove", onPointer, { passive: true });

    const reveal = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            reveal.unobserve(en.target);
          }
        }),
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    document.documentElement.classList.add("js");
    document.querySelectorAll(".reveal").forEach((el) => reveal.observe(el));

    const spy = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => {
            const on = a.getAttribute("href") === `#${en.target.id}`;
            a.classList.toggle("active", on);
            if (on) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        }),
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => spy.observe(s));

    // Safety net: never leave content hidden.
    const failsafe = setTimeout(() => {
      document.querySelectorAll(".reveal:not(.in)").forEach((el) => el.classList.add("in"));
    }, 2500);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
      if (raf) cancelAnimationFrame(raf);
      if (praf) cancelAnimationFrame(praf);
      reveal.disconnect();
      spy.disconnect();
      clearTimeout(failsafe);
    };
  }, []);
  return null;
}
