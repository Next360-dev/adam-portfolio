"use client";
import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";

export default function Footer() {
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
    <footer id="contact" className="py-20 px-6 pb-12 max-w-4xl mx-auto text-center border-t border-gray-200 mt-20">
      <div ref={ref} className="relative inline-block">
        <h2 className="text-5xl md:text-7xl font-[family-name:var(--font-anton)] font-black uppercase text-[#0e4c3a] mb-2">
          Have An Idea?
        </h2>
        <div className="absolute -right-8 -top-8 animate-bounce hidden md:block text-[#0e4c3a]">
          <MessageCircle size={48} />
        </div>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-center gap-4 mt-8">
        <button className="bg-white border-2 border-dashed border-[#0e4c3a] rounded-full p-4 hover:scale-110 transition-transform duration-300 group">
          <span className="text-[10px] font-bold uppercase block px-2 group-hover:text-[#0e4c3a]">
            Send Me A <br /> Request
          </span>
        </button>
        <h2 className="text-5xl md:text-7xl font-[family-name:var(--font-anton)] font-black uppercase text-[#0e4c3a]">
          Tell Me About It
        </h2>
      </div>

      <div className="mt-20 flex flex-col md:flex-row justify-between items-center text-[10px] font-bold tracking-widest uppercase opacity-60">
        <p>© 2024 Adam Portfolio</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <a href="#" className="hover:text-[#0e4c3a]">Privacy</a>
          <a href="#" className="hover:text-[#0e4c3a]">Terms</a>
          <a href="#" className="hover:text-[#0e4c3a]">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
