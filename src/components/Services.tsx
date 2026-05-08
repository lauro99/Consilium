"use client";

import { motion } from "framer-motion";
import { Scale, Users, FileText, Gavel, FileCheck, Shield, ChevronRight } from "lucide-react";

const services = [
  {
    title: "Protección Legal Empresarial",
    description: "Minimizamos riesgos y fortalecemos la seguridad jurídica.",
    icon: Shield,
    items: [
      "Prevención de riesgos legales",
      "Blindaje jurídico corporativo",
      "Estrategias de protección empresarial",
      "Acompañamiento jurídico integral",
      "Representación y defensa empresarial"
    ]
  },
  {
    title: "Área Laboral Corporativa",
    description: "Acompañamiento y resolución de conflictos laborales.",
    icon: Users,
    items: [
      "Auditorías laborales preventivas",
      "Defensa patronal",
      "Reglamentos internos de trabajo",
      "Actas administrativas",
      "Terminaciones laborales",
      "Cumplimiento normativo",
      "Capacitación empresarial"
    ]
  },
  {
    title: "Defensa Fiscal",
    description: "Atención especializada ante autoridades tributarias.",
    icon: FileText,
    items: [
      "Defensa ante autoridades fiscales",
      "Atención de requerimientos fiscales",
      "Estrategias de prevención fiscal",
      "Protección enfocada en LFPIORPI",
      "Medios de defensa fiscal",
      "Asesoría en cumplimiento tributario",
      "Acompañamiento en procedimientos fiscales"
    ]
  },
  {
    title: "Derecho Administrativo",
    description: "Asesoría y defensa ante determinaciones administrativas.",
    icon: Scale,
    items: [
      "Procedimientos administrativos",
      "Atención de verificaciones e inspecciones",
      "Recursos administrativos",
      "Defensa ante autoridades administrativas",
      "Gestión y seguimiento de trámites",
      "Asesoría regulatoria empresarial"
    ]
  },
  {
    title: "Área Penal Empresarial",
    description: "Defensa estratégica y protección patrimonial.",
    icon: Gavel,
    items: [
      "Asesoría con enfoque empresarial",
      "Seguimiento de carpetas de investigación",
      "Representación en juicios orales",
      "Seguimiento de actos de investigación",
      "Estrategia probatoria y pericial",
      "Protección patrimonial empresarial"
    ]
  },
  {
    title: "Consultoría Corporativa",
    description: "Alineamos la operación de tu empresa al marco legal vigente.",
    icon: FileCheck,
    items: [
      "Elaboración y revisión de contratos",
      "Políticas internas empresariales",
      "Cumplimiento legal corporativo",
      "Estrategias preventivas"
    ]
  }
];

export default function Services() {
  return (
    <section id="servicios" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl font-[family-name:var(--font-playfair)]"
          >
            Nuestros <span className="text-amber-600">Servicios</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg text-gray-600"
          >
            Protección legal empresarial integral
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-t-4 border-amber-500 flex flex-col h-full hover:-translate-y-2 group"
            >
              <div className="w-14 h-14 bg-amber-50 group-hover:bg-amber-100 rounded-xl flex items-center justify-center mb-6 text-amber-600 transition-colors">
                <service.icon className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3 font-[family-name:var(--font-playfair)]">{service.title}</h3>
              <p className="text-gray-600 mb-6 flex-grow">{service.description}</p>
              
              <ul className="space-y-3">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-start">
                    <ChevronRight className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700 ml-2">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
