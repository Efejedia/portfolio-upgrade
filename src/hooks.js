import { useEffect, useRef, useState } from "react";
import { START_YEAR } from "./data";

export function getExperienceLabel(start) {
  const startDate = typeof start === "number" ? new Date(start, 0, 1) : new Date(start);
  if (isNaN(startDate)) throw new Error("Invalid start date");
  const whole = Math.floor((new Date() - startDate) / (1000 * 60 * 60 * 24 * 365.2425));
  if (whole <= 0) return "<1 year";
  return whole === 1 ? "1+ year" : `${whole}+ years`;
}
export const yearsOfExperience = () => Math.max(0, new Date().getFullYear() - START_YEAR);

export function useTyping(texts) {
  const [text, setText] = useState("");
  useEffect(() => {
    let i = 0, c = 0, del = false, t;
    const tick = () => {
      const cur = texts[i];
      c += del ? -1 : 1;
      setText(cur.substring(0, c));
      let d = del ? 50 : 100;
      if (!del && c === cur.length) { d = 2000; del = true; }
      else if (del && c === 0) { del = false; i = (i + 1) % texts.length; d = 500; }
      t = setTimeout(tick, d);
    };
    t = setTimeout(tick, 1000);
    return () => clearTimeout(t);
  }, [texts]);
  return text;
}

export function useReveal() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

// Scroll progress, navbar background, parallax shapes, colour shift
export function useScrollEffects() {
  const [progress, setProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? y / max : 0;
      setScrolled(y > 100);
      setProgress(pct * 100);
      document.documentElement.style.setProperty("--primary-color", `hsl(${Math.floor(pct * 60) + 240}, 70%, 60%)`);
      document.querySelectorAll(".shape").forEach((s, i) => { s.style.transform = `translateY(${-(y * (0.5 + i * 0.1))}px)`; });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { progress, scrolled };
}

export function useKonami() {
  useEffect(() => {
    const seq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","KeyB","KeyA"];
    let keys = [];
    const onKey = (e) => {
      keys = [...keys, e.code].slice(-seq.length);
      if (keys.join() === seq.join()) {
        document.body.style.animation = "rainbow 2s infinite";
        setTimeout(() => (document.body.style.animation = ""), 5000);
        keys = [];
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);
}

// Hover handlers spread onto elements: <div {...tilt} />, <a {...magnet} />
export const tilt = {
  onMouseMove(e) {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    el.style.transform = `perspective(1000px) rotateX(${(y - r.height / 2) / 10}deg) rotateY(${(r.width / 2 - x) / 10}deg) translateZ(10px)`;
  },
  onMouseLeave(e) { e.currentTarget.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateZ(0)"; },
};
export const magnet = {
  onMouseMove(e) {
    const el = e.currentTarget, r = el.getBoundingClientRect();
    el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.1}px, ${(e.clientY - r.top - r.height / 2) * 0.1}px)`;
  },
  onMouseLeave(e) { e.currentTarget.style.transform = "translate(0, 0)"; },
};
