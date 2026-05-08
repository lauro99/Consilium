"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-24">
      {/* Background Image / Overlay */}
      <div className="absolute inset-0 bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/90 via-slate-900/80 to-slate-950 z-10" />
        <div 
          className="absolute inset-0 opacity-30 bg-cover bg-center mix-blend-overlay grayscale"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop')" }}
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto mt-20"
        >
          <div className="mb-8 inline-block">
            <span className="px-5 py-2 rounded border border-amber-600/30 text-amber-500 text-sm font-bold tracking-[0.2em] uppercase bg-amber-600/10">
              Firma Legal Especializada
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 font-[family-name:var(--font-playfair)]">
            Prevención legal que <br className="hidden md:block"/> <span className="text-amber-500">fortalece empresas.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto font-light">
            En <strong className="text-white font-medium">CONSILIUM</strong> ofrecemos soluciones jurídicas estratégicas enfocadas en la prevención, protección y estabilidad legal de las empresas.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <a 
              href="#servicios" 
              className="px-8 py-4 bg-amber-600 text-white rounded font-bold uppercase tracking-wider text-sm hover:bg-amber-700 transition-colors shadow-lg"
            >
              Nuestros Servicios
            </a>
            <a 
              href="#contacto" 
              className="px-8 py-4 bg-transparent border border-white text-white rounded font-bold uppercase tracking-wider text-sm hover:bg-white hover:text-slate-900 transition-colors"
            >
              Agendar Asesoría
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
