"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const points = [
    "Prevenir contingencias",
    "Fortalecer la estructura legal",
    "Actuar con rapidez"
  ];

  return (
    <section id="nosotros" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl font-bold tracking-tight text-gray-900 mb-6 font-[family-name:var(--font-playfair)]">
              ¿Por qué <span className="text-amber-600">CONSILIUM</span>?
            </h2>
            <div className="space-y-6 text-lg text-gray-600 leading-relaxed font-light">
              <p>
                En CONSILIUM no solo resolvemos conflictos: <strong>diseñamos estrategias legales</strong> para proteger la estabilidad, operación y crecimiento de las empresas.
              </p>
              <p>
                Nuestra firma brinda acompañamiento integral en materia corporativa, laboral, penal empresarial, fiscal y administrativa, permitiendo a nuestros clientes operar con mayor seguridad jurídica y menor exposición al riesgo.
              </p>
            </div>

            <div className="mt-10">
              <h3 className="text-xl font-semibold text-gray-900 mb-6">Cada estrategia está enfocada en:</h3>
              <ul className="space-y-4">
                {points.map((point, index) => (
                  <motion.li 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2 className="text-amber-500 w-6 h-6 flex-shrink-0" />
                    <span className="text-gray-800 font-medium">{point}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <div className="mt-10 p-6 bg-slate-50 border-l-4 border-amber-600 rounded-r-lg">
              <p className="text-slate-900 font-medium italic font-[family-name:var(--font-playfair)]">
                "Más que representación legal, ofrecemos respaldo estratégico para empresas que buscan protección, prevención y certeza."
              </p>
            </div>
          </motion.div>

          {/* Premium Stock Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-[600px] rounded-sm overflow-hidden shadow-2xl border-l-[6px] border-amber-600"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform hover:scale-105 duration-700"
              style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop')" }}
            />
            {/* Elegant overlay gradient to match brand colors */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent mix-blend-multiply" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
