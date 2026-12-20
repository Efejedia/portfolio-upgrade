import { skills } from "../data";
import { tilt, useReveal } from "../hooks";
import { SectionHeader } from "./ui";

function SkillItem({ icon, name, level }) {
  const [ref, seen] = useReveal();
  return (
    <div ref={ref} className="skill-item" style={seen ? { animation: "fadeInUp 0.8s ease-out forwards" } : undefined} {...tilt}>
      <div className="skill-icon"><i className={icon}></i></div>
      <span>{name}</span>
      <div className="skill-level" style={{ width: seen ? `${level}%` : 0, transitionDelay: "200ms" }}></div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills">
      <div className="container">
        <SectionHeader n="02" title="Skills & Technologies" />
        <div className="skills-content">
          <div className="skills-categories">
            {Object.entries(skills).map(([cat, items]) => (
              <div className="skill-category" key={cat}>
                <h3>{cat}</h3>
                <div className="skill-items">
                  {items.map(([icon, name, level]) => <SkillItem key={name} icon={icon} name={name} level={level} />)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
