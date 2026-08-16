"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Works", href: "#works" },
  { label: "About", href: "#about" },
  { label: "Testimonial", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

const socials = ["Facebook", "Instagram", "Twitter", "LinkedIn"];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50">
        <nav className="px-6 py-6 flex justify-between items-start relative">
          {/* Logo */}
          <div className="w-1/4">
            <a href="#" className="text-3xl font-[family-name:var(--font-dancing)] text-[#1a1a1a]">Adam</a>
          </div>

          {/* Desktop Nav - Pill Shape */}
          <div className="hidden md:flex bg-white/90 backdrop-blur-sm px-8 py-3 rounded-full shadow-sm items-center gap-8 text-xs font-bold tracking-widest uppercase border border-gray-100">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} className="hover:text-[#0e4c3a] transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          {/* Socials */}
          <div className="hidden md:flex flex-col gap-1 items-end w-1/4 text-[10px] font-bold tracking-widest uppercase">
            {socials.map((s) => (
              <a key={s} href="#" className="hover:opacity-70">{s}</a>
            ))}
          </div>

          {/* Mobile Toggle */}
          <button onClick={() => setMobileOpen(true)} className="md:hidden p-2 text-[#1a1a1a]">
            <Menu size={24} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-[#f3f2ea] z-40 flex flex-col items-center justify-center gap-8 text-xl font-bold uppercase tracking-widest transition-opacity duration-300 ${mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <button onClick={() => setMobileOpen(false)} className="absolute top-6 right-6 p-2">
          <X size={24} />
        </button>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="hover:text-[#0e4c3a] transition-colors">
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
