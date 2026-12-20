import { getExperienceLabel, yearsOfExperience } from "../hooks";
import { START_YEAR } from "../data";
import { Reveal, SectionHeader, Counter } from "./ui";

const code = [
  <><span className="keyword">const</span> <span className="variable">developer</span> = {"{"}</>,
  <>&nbsp;&nbsp;<span className="property">name</span>: <span className="string">'_Dev Lee'</span>,</>,
  <>&nbsp;&nbsp;<span className="property">skills</span>: [<span className="string">'React'</span>, <span className="string">'Node.js'</span>, <span className="string">'PHP'</span>],</>,
  <>&nbsp;&nbsp;<span className="property">passion</span>: <span className="string">'Creating amazing UX'</span></>,
  <>{"};"}</>,
];

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <SectionHeader n="01" title="About Me" />
        <div className="about-content">
          <div className="about-text">
            <div className="text-reveal">
              <Reveal as="p" anim="slideInLeft">
                I'm a passionate full-stack developer with <span className="experience-badge">{getExperienceLabel(START_YEAR)}</span> of
                experience creating digital solutions that make a difference. My journey began with curiosity
                about how things work on the web, and it has evolved into a deep love for crafting exceptional user experiences.
              </Reveal>
              <Reveal as="p" anim="slideInLeft" delay={200}>
                I specialize in modern web technologies including React, Node.js, PHP, and cloud platforms.
                I believe in writing clean, maintainable code and staying up-to-date with the latest industry trends and best practices.
              </Reveal>
            </div>
            <div className="stats-grid">
              {[[50, "Projects Completed"], [yearsOfExperience(), "Years Experience"], [25, "Happy Clients"]].map(([n, label]) => (
                <div className="stat-item" key={label}><Counter to={n} /><div className="stat-label">{label}</div></div>
              ))}
            </div>
          </div>
          <div className="about-visual">
            <Reveal className="code-window" anim="slideInLeft">
              <div className="window-header">
                <div className="window-controls"><span className="control close"></span><span className="control minimize"></span><span className="control maximize"></span></div>
                <span className="window-title">developer.js</span>
              </div>
              <div className="code-content">
                {code.map((line, i) => (
                  <div className="code-line" key={i}><span className="line-number">{i + 1}</span><span className="code-text">{line}</span></div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
