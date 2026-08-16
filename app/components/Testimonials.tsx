"use client";
import { useEffect, useRef } from "react";

const testimonials = [
  {
    quote: "Thanks to your efforts Adam, you successfully exceeded the client's business goals. The end client commended the eye-catching and functional website positively.",
    name: "Leslie Alexander",
    role: "Founder & CEO of Studio",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
  },
  {
    quote: "The site architecture and digital strategy were impeccably executed. The team praised the quick turnaround and effective communication.",
    name: "Esther Howard",
    role: "Product Manager",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
  },
];

export default function Testimonials() {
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
    <section id="testimonials" className="py-20 px-6 max-w-7xl mx-auto">
      <div ref={ref}>
        <h2 className="text-4xl md:text-6xl font-[family-name:var(--font-anton)] font-black uppercase text-center mb-16 text-[#0e4c3a]">
          What People Say About Me
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {testimonials.map((t) => (
          <div key={t.name} className="bg-white p-8 rounded-xl shadow-sm flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
            <div className="w-24 h-24 shrink-0 rounded-full overflow-hidden border-4 border-[#f3f2ea]">
              <img src={t.image} className="w-full h-full object-cover" alt={t.name} />
            </div>
            <div>
              <p className="text-xs font-bold tracking-wider leading-relaxed mb-4 uppercase">
                &ldquo;{t.quote}&rdquo;
              </p>
              <h4 className="font-black font-[family-name:var(--font-anton)] text-xl uppercase">{t.name}</h4>
              <p className="text-[10px] font-bold opacity-50 uppercase">{t.role}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
