"use client";
import { useEffect, useRef } from "react";

export default function Workstation() {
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
    <section className="py-20 px-6 max-w-7xl mx-auto overflow-hidden">
      <div className="relative">
        {/* Background Text */}
        <h2 className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-[family-name:var(--font-anton)] font-black uppercase text-[#0e4c3a] opacity-5 pointer-events-none whitespace-nowrap z-0">
          Workstation
        </h2>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
          {/* Text Block */}
          <div ref={ref} className="md:col-span-1 p-6">
            <p className="text-xs font-bold uppercase tracking-widest mb-4">
              Gears are mechanical devices used to transmit power.
            </p>
            <div className="h-1 w-12 bg-[#0e4c3a] mb-6" />
            <h3 className="text-3xl font-[family-name:var(--font-anton)] font-bold uppercase mb-2 text-[#0e4c3a]">
              Favorite Gears
            </h3>
            <p className="text-sm opacity-70">
              Gears help convert the low rotational speed of the blades to high speed rotation for electricity generation.
            </p>
          </div>

          {/* Images */}
          <div className="md:col-span-2 grid grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&q=80&w=600"
              alt="Workstation 1"
              className="w-full h-64 object-cover rounded-xl shadow-lg rotate-2 hover:rotate-0 transition-transform duration-500"
            />
            <img
              src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=600"
              alt="Workstation 2"
              className="w-full h-64 object-cover rounded-xl shadow-lg -rotate-2 mt-8 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
