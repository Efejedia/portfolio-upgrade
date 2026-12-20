import { useState } from "react";
import { navLinks } from "../data";

export default function Navbar({ scrolled }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  const go = (e, id) => {
    e.preventDefault();
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
    setOpen(false);
  };

  return (
    <nav className="navbar" style={{ background: scrolled ? "rgba(17, 17, 24, 0.95)" : "rgba(30, 30, 46, 0.8)" }}>
      <div className="nav-container">
        <div className="nav-logo"><span className="logo-text p-4">_Dev</span><div className="logo-pulse"></div></div>
        <ul className={`nav-menu${open ? " active" : ""}`}>
          {navLinks.map(([id, label]) => (
            <li key={id}><a href={`#${id}`} className={`nav-link${active === id ? " active" : ""}`} onClick={(e) => go(e, id)}>{label}</a></li>
          ))}
        </ul>
        <div className={`hamburger${open ? " active" : ""}`} onClick={() => setOpen(!open)}><span></span><span></span><span></span></div>
      </div>
    </nav>
  );
}
