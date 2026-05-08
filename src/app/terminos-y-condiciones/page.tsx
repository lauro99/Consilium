import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Términos y Condiciones | Consilium Prevención Legal",
  description: "Términos y condiciones de uso de los servicios de Consilium Prevención Legal.",
};

export default function TermsAndConditions() {
  return (
    <main className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <div className="flex-grow pt-32 pb-24 max-w-4xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 font-[family-name:var(--font-playfair)] text-slate-900">Términos y Condiciones</h1>
        
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            <strong>Última actualización:</strong> {new Date().toLocaleDateString("es-MX", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">1. Aceptación de los términos</h2>
          <p>
            Al acceder y utilizar el sitio web de Consilium Prevención Legal, usted acepta estar sujeto a estos términos y condiciones. Si no está de acuerdo con alguna parte de estos términos, le solicitamos que no utilice nuestro sitio web.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">2. Naturaleza informativa</h2>
          <p>
            El contenido disponible en este sitio web tiene propósitos puramente informativos y no constituye asesoría legal ni establece una relación abogado-cliente. Para una consulta formal, es necesario contactar directamente a nuestros especialistas para la suscripción de un contrato de prestación de servicios.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">3. Propiedad intelectual</h2>
          <p>
            Todo el contenido, diseños, logotipos e imágenes presentados en este sitio web son propiedad intelectual de Consilium Prevención Legal. Queda prohibida su reproducción, distribución o modificación sin autorización previa y por escrito.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">4. Limitación de responsabilidad</h2>
          <p>
            Consilium Prevención Legal no se hace responsable de daños o perjuicios derivados del uso directo o indirecto de la información contenida en este sitio web. Las decisiones tomadas en base a la información aquí mostrada son responsabilidad exclusiva del usuario.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">5. Modificaciones</h2>
          <p>
            Nos reservamos el derecho de actualizar, modificar o cambiar estos términos y condiciones en cualquier momento y sin previo aviso. Los cambios surtirán efecto inmediatamente al ser publicados en esta página.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">6. Jurisdicción</h2>
          <p>
            Para la interpretación y cumplimiento de los presentes Términos y Condiciones, las partes se someten a la jurisdicción de los tribunales competentes en la Ciudad de México, México.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}