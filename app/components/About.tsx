"use client";
import { useEffect, useRef } from "react";
import { Layers, Code, Monitor, Star } from "lucide-react";

const skills = [
  { icon: <Layers size={48} />, label: "Interactive Design", bg: "bg-white" },
  { icon: <Code size={48} />, label: "Clean Code", bg: "bg-white", mt: true },
  { icon: <Monitor size={48} />, label: "Responsive", bg: "bg-white", mtNeg: true },
  { icon: <div className="font-[family-name:var(--font-anton)] font-bold text-4xl mb-1">4+</div>, label: "Years Exp.", bg: "bg-[#0e4c3a] text-white" },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) el.classList.add("animate-on-scroll-visible"); },
      { threshold: 0.05 }
    );
    el.classList.add("animate-on-scroll-hidden");
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 px-6 max-w-7xl mx-auto">
      <div className="mb-16">
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-[family-name:var(--font-anton)] font-black uppercase text-center leading-[0.9] text-[#0e4c3a]">
          Passionate<br />About Development
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Visual Grid */}
        <div ref={ref} className="grid grid-cols-2 gap-4">
          {skills.map((skill, i) => (
            <div
              key={skill.label}
              className={`${skill.bg} p-6 rounded-2xl shadow-sm aspect-square flex flex-col items-center justify-center text-center ${
                skill.mt ? "mt-8" : ""
              } ${skill.mtNeg ? "-mt-8" : ""}`}
            >
              <div className={`mb-4 ${skill.bg.includes("0e4c3a") ? "text-white" : "text-[#0e4c3a]"}`}>
                {skill.icon}
              </div>
              <span className="font-bold text-xs uppercase">{skill.label}</span>
            </div>
          ))}
        </div>

        {/* Right Content */}
        <div className="space-y-8">
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 transition-transform hover:scale-105 duration-300">
            <h3 className="font-bold text-lg uppercase mb-2">Work Experience</h3>
            <p className="text-sm leading-relaxed opacity-70">
              Adam is a student in interactive development and is currently doing his apprenticeship. He has a passion for creating smooth digital experiences.
            </p>
          </div>
          <div className="bg-white p-8 rounded-lg shadow-sm border border-gray-100 transition-transform hover:scale-105 duration-300">
            <h3 className="font-bold text-lg uppercase mb-2">Philosophy</h3>
            <p className="text-sm leading-relaxed opacity-70">
              An adept of Scandinavian culture and lifestyle, he draws daily inspiration from their minimalist philosophy and has developed a keen eye for detail.
            </p>
          </div>
          <button className="bg-white border border-gray-300 px-6 py-3 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-[#0e4c3a] hover:text-white transition-colors duration-300">
            Read All ↗
          </button>
        </div>
      </div>
    </section>
  );
}
