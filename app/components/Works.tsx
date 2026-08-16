"use client";
import { useEffect, useRef } from "react";

const projects = [
  {
    title: "REALITY",
    name: "Reality Affodils",
    year: "2023",
    image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&q=80&w=800",
    bg: "bg-[#e8e6dc]",
    textOverlay: true,
    mt: false,
  },
  {
    title: "At Least\nYou Tried",
    name: "Airma Consultations",
    year: "2024",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=800",
    bg: "bg-white",
    textOverlay: false,
    mt: true,
  },
  {
    title: "9",
    name: "Traditional Jardin",
    year: "2024",
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800",
    bg: "bg-[#2a2a2a]",
    textOverlay: false,
    mt: false,
  },
];

export default function Works() {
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
    <section id="works" className="py-20 px-6 max-w-7xl mx-auto">
      <div ref={ref} className="flex flex-col md:flex-row justify-between items-start mb-12">
        <h2 className="text-[15vw] md:text-9xl font-[family-name:var(--font-anton)] font-black uppercase leading-none text-[#0e4c3a]">
          Works
        </h2>
        <div className="max-w-md mt-4 md:mt-8 text-sm font-medium opacity-80">
          DURING HIS PROFESSIONAL EXPERIENCE, ADAM HAS HAD THE OPPORTUNITY TO WORK ON A WIDE VARIETY OF PROJECTS.
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <div key={project.name} className={`group cursor-pointer ${project.mt ? "lg:mt-20" : ""}`}>
            <div className={`${project.bg} p-8 aspect-[4/5] flex items-center justify-center relative overflow-hidden rounded-lg hover:shadow-xl transition-all`}>
              <img
                src={project.image}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                alt={project.name}
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
              {project.textOverlay ? (
                <h3 className="relative text-white font-[family-name:var(--font-anton)] text-6xl font-black mix-blend-overlay">
                  {project.title}
                </h3>
              ) : project.title === "9" ? (
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="bg-white text-black font-[family-name:var(--font-anton)] font-black text-8xl w-32 h-32 rounded-full flex items-center justify-center shadow-2xl">
                    9
                  </span>
                </div>
              ) : (
                <div className="absolute bottom-8 left-8 bg-white/90 p-4 backdrop-blur-sm rounded-lg max-w-[80%]">
                  <p className="font-black text-2xl uppercase leading-none text-[#0e4c3a] whitespace-pre-line">{project.title}</p>
                </div>
              )}
            </div>
            <div className="mt-4 flex justify-between items-center">
              <span className="font-bold uppercase text-sm">{project.name}</span>
              <span className="text-xs font-bold opacity-50">{project.year}</span>
            </div>
            <a href="#" className="text-xs font-bold mt-1 block hover:underline">View Project &gt;</a>
          </div>
        ))}
      </div>
    </section>
  );
}
