"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? "bg-white/95 backdrop-blur-md shadow-md py-2 border-b border-gray-100" : "bg-white shadow-sm py-4"}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center">
        <div className="flex items-center">
          <a href="/">
            <Image 
              src="/images/Logo.jpeg" 
              alt="Consilium Prevención Legal" 
              width={170} 
              height={100} 
              className="object-contain"
              priority
            />
          </a>
        </div>

        <nav className="hidden md:flex items-center gap-10">
          <a href="/#inicio" className="text-[13px] font-bold tracking-[0.15em] text-slate-800 hover:text-amber-600 transition-colors uppercase">Inicio</a>
          <a href="/#servicios" className="text-[13px] font-bold tracking-[0.15em] text-slate-800 hover:text-amber-600 transition-colors uppercase">Servicios</a>
          <a href="/#nosotros" className="text-[13px] font-bold tracking-[0.15em] text-slate-800 hover:text-amber-600 transition-colors uppercase">Por qué Consilium</a>
          <a href="/#contacto" className="bg-[#0f172a] text-white px-8 py-3.5 rounded-sm text-[13px] font-bold tracking-[0.15em] hover:bg-amber-600 transition-colors uppercase">
            Contacto
          </a>
        </nav>

        <button 
          className="md:hidden p-2 rounded-md text-slate-900 hover:text-amber-600"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-gray-100"
          >
            <div className="px-6 py-6 flex flex-col gap-5">
              <a href="/#inicio" onClick={() => setMobileMenuOpen(false)} className="text-base font-bold text-slate-800 uppercase">Inicio</a>
              <a href="/#servicios" onClick={() => setMobileMenuOpen(false)} className="text-base font-bold text-slate-800 uppercase">Servicios</a>
              <a href="/#nosotros" onClick={() => setMobileMenuOpen(false)} className="text-base font-bold text-slate-800 uppercase">Por qué Consilium</a>
              <a href="/#contacto" onClick={() => setMobileMenuOpen(false)} className="bg-slate-900 text-center text-white px-5 py-3 rounded font-bold uppercase mt-2">
                Contacto
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
