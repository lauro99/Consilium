import { Shield } from "lucide-react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-gray-400 py-16 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center mb-6">
            <a href="/">
              <Image 
                src="/images/Logo.jpeg" 
                alt="Consilium Logo" 
                width={140} 
                height={80} 
                className="object-contain p-2 bg-white rounded shadow-md cursor-pointer"
              />
            </a>
          </div>
          <p className="text-sm font-light leading-relaxed mb-6">
            Prevención legal que fortalece empresas. Acompañamiento integral en materia corporativa, laboral, fiscal, administrativa y penal empresarial.
          </p>
          <div className="flex gap-4">
            <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-gray-400 hover:bg-blue-600 hover:text-white transition-all shadow-md">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z"/>
              </svg>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-gray-400 hover:bg-pink-600 hover:text-white transition-all shadow-md">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-gray-400 hover:bg-green-500 hover:text-white transition-all shadow-md">
              <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.79 3.08 1.21 4.79 1.21 5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm5.46 14.18c-.23.63-1.34 1.21-1.85 1.27-.51.05-1.12.18-3.41-.77-2.75-1.13-4.52-3.95-4.66-4.13-.13-.18-1.11-1.48-1.11-2.82 0-1.34.7-2.02.95-2.33.25-.32.55-.4.74-.4h.52c.2 0 .47-.07.72.39.26.47.64 1.57.7 1.69.06.13.1.28.02.47-.08.2-.12.31-.24.46-.12.15-.26.33-.36.44-.11.13-.23.27-.11.48.12.21.52.88 1.13 1.42.79.71 1.44.93 1.65 1.05.21.11.34.09.47-.05.13-.15.57-.66.72-.88.15-.23.31-.19.5-.12.19.06 1.23.58 1.44.69.21.11.36.17.41.27.05.1.05.58-.18 1.21z"/>
              </svg>
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6 tracking-wider">Enlaces Rápidos</h4>
          <ul className="space-y-3">
            <li><a href="/#inicio" className="hover:text-amber-500 transition-colors text-sm">Inicio</a></li>
            <li><a href="/#servicios" className="hover:text-amber-500 transition-colors text-sm">Servicios</a></li>
            <li><a href="/#nosotros" className="hover:text-amber-500 transition-colors text-sm">¿Por qué Consilium?</a></li>
            <li><a href="/#contacto" className="hover:text-amber-500 transition-colors text-sm">Contacto</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-white font-semibold mb-6 tracking-wider">Aviso Legal</h4>
          <p className="text-sm font-light leading-relaxed mb-4">
            La información presentada en esta página es de carácter informativo y no constituye asesoría legal formal.
          </p>
          <a href="/politica-de-privacidad" className="text-sm text-gray-500 hover:text-amber-500 transition-colors block">Política de Privacidad</a>
          <a href="/terminos-y-condiciones" className="text-sm text-gray-500 hover:text-amber-500 transition-colors block mt-2">Términos y Condiciones</a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mt-12 pt-8 border-t border-gray-800 text-sm text-center font-light">
        © {new Date().getFullYear()} CONSILIUM Prevención Legal. Todos los derechos reservados.
      </div>
    </footer>
  );
}
