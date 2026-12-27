import { useRef, useState } from "react";
import { typingTexts, socials } from "../data";
import { useTyping, magnet } from "../hooks";
import { Reveal } from "./ui";
import ParticleCanvas from "./ParticleCanvas";

const rnd = () => Math.random() * 10 - 5;

export default function Hero() {
  const typed = useTyping(typingTexts);
  const [toast, setToast] = useState(false);
  const nameRef = useRef(null);

  const glitch = () => {
    let n = 0;
    const id = setInterval(() => {
      const el = nameRef.current;
      if (!el) return clearInterval(id);
      if (n++ < 10) el.style.textShadow = `${rnd()}px ${rnd()}px 0 #ff0000, ${rnd()}px ${rnd()}px 0 #00ff00, ${rnd()}px ${rnd()}px 0 #0000ff`;
      else { el.style.textShadow = "none"; clearInterval(id); }
    }, 50);
  };

  const onDownload = () => { setToast(true); setTimeout(() => setToast(false), 5000); };

  return (
    <section id="home" className="hero">
      <ParticleCanvas />
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="greeting"><span className="wave">👋</span><span>Hello, I'm</span></div>
            <h1 className="hero-title">
              <span className="name-text" ref={nameRef} onMouseEnter={glitch}>_Dev Lee</span>
              <div className="title-animation"><span className="typing-text">{typed}</span><span className="cursor">|</span></div>
            </h1>
            <p className="hero-description">
              I craft digital experiences that blend creativity with cutting-edge technology.
              Specializing in full-stack development with a passion for clean code and innovative solutions.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="btn btn-primary" {...magnet}><span>View My Work</span><i className="fas fa-arrow-right"></i></a>
              <a href="/myCV.docx" download className="btn btn-secondary" onClick={onDownload} {...magnet}><i className="fas fa-download"></i><span>Download CV</span></a>
            </div>
            {/*  <div className={`toast${toast ? " show" : ""}`} role="alert">CV download started successfully 📄</div> */}
            <div className="social-links">
              {socials.map(([name, href], i) => (
                <a target="_blank" key={name} href={href} className="social-link" aria-label={name} style={{ animation: `float-card 3s ease-in-out ${i * 0.1}s infinite` }}>
                  <i  className={`fab fa-${name}`}></i>
                </a>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <Reveal className="profile-container" anim="slideInLeft">
              <div className="profile-image">
                {<div className="image-placeholder"><img src="https://raw.githubusercontent.com/Efejedia/img/main/devlee.png" style={{ width: "100%" }} alt="Dev Lee" /></div>}
                <div className="profile-ring"></div>
                <div className="profile-dots">{[1, 2, 3, 4].map((n) => <div key={n} className={`dot dot-${n}`}></div>)}</div>
              </div>
              <div className="floating-cards">
                <div className="card card-1"><i className="fab fa-react"></i><span>React</span></div>
                <div className="card card-2"><i className="fab fa-node-js"></i><span>Node.js</span></div>
                <div className="card card-3"><i className="fas fa-database"></i><span>Database</span></div>
              </div>
            </Reveal>
          </div>
        </div>
        <div className="scroll-indicator"><div className="scroll-line"></div><span>Scroll Down</span></div>
      </div>
    </section>
  );
}
