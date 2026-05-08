"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", company: "", email: "", phone: "", service: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus("success");
        setFormData({ name: "", company: "", email: "", phone: "", service: "", message: "" });
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section id="contacto" className="py-24 bg-slate-900 text-gray-200 relative">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6 font-[family-name:var(--font-playfair)] text-white">Contáctanos</h2>
            <p className="text-gray-400 text-lg mb-10 max-w-md">
              Estamos listos para brindar la protección y prevención legal que tu empresa necesita.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-600/10 rounded flex items-center justify-center border border-amber-600/20">
                  <Phone className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">Teléfono</p>
                  <p className="text-lg font-medium text-white">+52 (55) 1234-5678</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-600/10 rounded flex items-center justify-center border border-amber-600/20">
                  <Mail className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">Correo Electrónico</p>
                  <p className="text-lg font-medium text-white">contacto@consilium.com.mx</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-600/10 rounded flex items-center justify-center border border-amber-600/20">
                  <MapPin className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-gray-500">Ubicación</p>
                  <p className="text-lg font-medium text-white">Ciudad de México, México</p>
                </div>
              </div>
            </div>

            <div className="mt-12">
              <p className="text-xs uppercase tracking-wider text-gray-500 mb-4">Síguenos en</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-md">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center text-gray-400 hover:bg-pink-600 hover:text-white transition-all shadow-md">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                  </svg>
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition-all shadow-md">
                  <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.46 14.18c-.23.63-1.34 1.21-1.85 1.27-.51.05-1.12.18-3.41-.77-2.75-1.13-4.52-3.95-4.66-4.13-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2.02.95-2.33.25-.32.55-.4.74-.4h.52c.2 0 .47-.07.72.39.26.47.64 1.57.7 1.69.06.13.1.28.02.47-.08.2-.12.31-.24.46-.12.15-.26.33-.36.44-.11.13-.23.27-.11.48.12.21.52.88 1.13 1.42.79.71 1.44.93 1.65 1.05.21.11.34.09.47-.05.13-.15.57-.66.72-.88.15-.23.31-.19.5-.12.19.06 1.23.58 1.44.69.21.11.36.17.41.27.05.1.05.58-.18 1.21z"/>
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-white rounded-lg p-8 text-gray-900 shadow-2xl border-t-4 border-amber-600"
          >
            <h3 className="text-2xl font-bold mb-6 font-[family-name:var(--font-playfair)]">Envíanos un mensaje</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold tracking-wide text-gray-700 mb-1 uppercase">Nombre Completo *</label>
                  <input 
                    type="text" 
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none transition-all bg-gray-50/50"
                    placeholder="Nombre de contacto"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold tracking-wide text-gray-700 mb-1 uppercase">Empresa</label>
                  <input 
                    type="text" 
                    value={formData.company}
                    onChange={(e) => setFormData({...formData, company: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none transition-all bg-gray-50/50"
                    placeholder="Razón social o empresa"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-bold tracking-wide text-gray-700 mb-1 uppercase">Correo *</label>
                  <input 
                    type="email" 
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none transition-all bg-gray-50/50"
                    placeholder="correo@empresa.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold tracking-wide text-gray-700 mb-1 uppercase">Teléfono</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none transition-all bg-gray-50/50"
                    placeholder="55 0000 0000"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold tracking-wide text-gray-700 mb-1 uppercase">Servicio de interés</label>
                <select
                  value={formData.service}
                  onChange={(e) => setFormData({...formData, service: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none transition-all bg-gray-50/50 appearance-none"
                >
                  <option value="">Selecciona un área de práctica...</option>
                  <option value="Protección Legal Empresarial">Protección Legal Empresarial</option>
                  <option value="Área Laboral Corporativa">Área Laboral Corporativa</option>
                  <option value="Defensa Fiscal">Defensa Fiscal</option>
                  <option value="Derecho Administrativo">Derecho Administrativo</option>
                  <option value="Área Penal Empresarial">Área Penal Empresarial</option>
                  <option value="Consultoría Corporativa">Consultoría Corporativa</option>
                  <option value="Otro">Otro asunto</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold tracking-wide text-gray-700 mb-1 uppercase">Mensaje *</label>
                <textarea 
                  required
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 border border-gray-300 rounded focus:ring-1 focus:ring-amber-600 focus:border-amber-600 outline-none transition-all resize-none bg-gray-50/50"
                  placeholder="¿Cómo podemos ayudarte?"
                ></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={status === "loading"}
                className={`w-full py-4 rounded font-bold uppercase tracking-wider text-white flex items-center justify-center gap-2 transition-all ${status === "loading" ? "bg-gray-400" : "bg-amber-600 hover:bg-amber-700 shadow-md"}`}
              >
                {status === "loading" ? "Enviando..." : (
                  <>Enviar Mensaje <Send className="w-5 h-5" /></>
                )}
              </button>

              {status === "success" && (
                <p className="text-green-600 text-center font-medium mt-4">¡Mensaje enviado con éxito! Nos pondremos en contacto pronto.</p>
              )}
              {status === "error" && (
                <p className="text-red-600 text-center font-medium mt-4">Hubo un error al enviar el mensaje. Intenta nuevamente.</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
