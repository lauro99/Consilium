import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Política de Privacidad | Consilium Prevención Legal",
  description: "Política de privacidad y aviso de privacidad de Consilium Prevención Legal.",
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen flex flex-col bg-slate-50">
      <Header />
      <div className="flex-grow pt-32 pb-24 max-w-4xl mx-auto px-6 lg:px-8">
        <h1 className="text-4xl font-bold mb-8 font-[family-name:var(--font-playfair)] text-slate-900">Política de Privacidad</h1>
        
        <div className="space-y-6 text-gray-700 leading-relaxed">
          <p>
            <strong>Última actualización:</strong> {new Date().toLocaleDateString("es-MX", { year: "numeric", month: "long", day: "numeric" })}
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">1. Identidad y domicilio del Responsable</h2>
          <p>
            Consilium Prevención Legal ("la Firma"), con domicilio en Ciudad de México, México, es responsable del tratamiento y protección de sus datos personales, operando bajo estricto apego a los principios de licitud, consentimiento, información, calidad, finalidad, lealtad, proporcionalidad y responsabilidad.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">2. Datos personales recabados</h2>
          <p>
            Para llevar a cabo las finalidades descritas en el presente aviso de privacidad, recabaremos los siguientes datos personales: nombre completo, correo electrónico, teléfono de contacto y nombre de la empresa a la que representa.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">3. Finalidad del tratamiento de datos</h2>
          <p>
            Sus datos personales serán utilizados exclusivamente para las siguientes finalidades: responder a sus solicitudes de información, proveer los servicios legales y de consultoría requeridos, facturación, y contacto directo relacionado con nuestros servicios.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">4. Transferencia de datos</h2>
          <p>
            Consilium Prevención Legal no transfiere, vende ni arrienda sus datos personales a terceros, salvo requerimiento por autoridad competente debidamente fundado y motivado.
          </p>

          <h2 className="text-2xl font-semibold text-slate-800 mt-8 mb-4">5. Derechos ARCO</h2>
          <p>
            Usted tiene derecho a conocer qué datos personales tenemos de usted, para qué los utilizamos y las condiciones del uso que les damos (Acceso). Asimismo, es su derecho solicitar la corrección de su información personal caso de que esté desactualizada, sea inexacta o incompleta (Rectificación); que la eliminemos de nuestros registros o bases de datos cuando considere que la misma no está siendo utilizada adecuadamente (Cancelación); así como oponerse al uso de sus datos personales para fines específicos (Oposición). Estos derechos se conocen como derechos ARCO.
          </p>
          <p>
            Para el ejercicio de cualquiera de los derechos ARCO, usted deberá presentar la solicitud respectiva a través de nuestro correo electrónico: contacto@consilium.com.mx.
          </p>
        </div>
      </div>
      <Footer />
    </main>
  );
}