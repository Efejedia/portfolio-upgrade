import { useEffect, useState } from "react";
import { useReveal } from "../hooks";

export function Reveal({ as: Tag = "div", anim = "fadeInUp", delay = 0, style, ...rest }) {
  const [ref, seen] = useReveal();
  return <Tag ref={ref} style={{ ...style, ...(seen && { animation: `${anim} 0.8s ease-out ${delay}ms forwards` }) }} {...rest} />;
}

export function SectionHeader({ n, title }) {
  return (
    <div className="section-header">
      <span className="section-number">{n}</span>
      <h2 className="section-title">{title}</h2>
      <div className="section-line"></div>
    </div>
  );
}

export function Counter({ to }) {
  const [ref, seen] = useReveal();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let cur = 0;
    const step = to / (2000 / 16);
    const t = setInterval(() => {
      cur += step;
      if (cur >= to) { cur = to; clearInterval(t); }
      setN(Math.floor(cur));
    }, 16);
    return () => clearInterval(t);
  }, [seen, to]);
  return <div ref={ref} className="stat-number">{n}</div>;
}
