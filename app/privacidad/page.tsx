import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card } from "@/components/ui/card"

export const metadata = {
  title: "Política de Privacidad | LATIDO",
  description: "Política de privacidad del evento LATIDO",
}

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>

        <Card className="glass p-8 md:p-12">
          <h1 className="font-serif text-4xl md:text-5xl mb-4">Política de Privacidad</h1>
          <p className="text-muted-foreground mb-8">Última actualización: Diciembre 2025</p>

          <div className="prose prose-invert prose-lg max-w-none space-y-8">
            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">1. Información que recopilamos</h2>
              <p className="text-foreground/90 leading-relaxed mb-4">
                Para procesar tu inscripción a LATIDO, recopilamos la siguiente información personal:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/90">
                <li>Nombre completo</li>
                <li>Correo electrónico</li>
                <li>Número de WhatsApp</li>
                <li>Número de documento (opcional)</li>
                <li>Información de pago (procesada de forma segura por terceros)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">2. Uso de tu información</h2>
              <p className="text-foreground/90 leading-relaxed mb-4">Utilizamos tu información para:</p>
              <ul className="list-disc list-inside space-y-2 text-foreground/90">
                <li>Procesar tu inscripción y pago</li>
                <li>Enviarte información relevante sobre el evento (ubicación exacta, horarios, recomendaciones)</li>
                <li>Comunicarnos contigo por WhatsApp o correo para coordinar logística</li>
                <li>Enviarte tu entrada digital y código QR</li>
                <li>Mejorar nuestra comunicación y servicios futuros</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">3. Protección de datos</h2>
              <p className="text-foreground/90 leading-relaxed">
                Nos comprometemos a proteger tu información personal. Implementamos medidas de seguridad técnicas y
                organizativas para evitar accesos no autorizados, pérdida o alteración de tus datos. Tu información de
                pago es procesada por pasarelas seguras certificadas y nunca almacenamos datos completos de tarjetas.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">4. Compartir información con terceros</h2>
              <p className="text-foreground/90 leading-relaxed mb-4">
                No vendemos ni compartimos tu información personal con terceros para fines comerciales. Únicamente
                compartimos datos cuando es estrictamente necesario:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/90">
                <li>Procesadores de pago para completar transacciones</li>
                <li>Servicios de email y mensajería para comunicaciones del evento</li>
                <li>Proveedores de transporte (solo si elegiste transporte desde Bogotá)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">5. Comunicaciones</h2>
              <p className="text-foreground/90 leading-relaxed">
                Al registrarte, aceptas recibir comunicaciones relacionadas con el evento por correo electrónico y
                WhatsApp. Estas incluyen confirmación de compra, detalles logísticos, recordatorios y el kit de
                bienvenida digital. No enviamos spam ni comunicaciones comerciales no relacionadas con LATIDO.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">6. Cookies y tecnologías de seguimiento</h2>
              <p className="text-foreground/90 leading-relaxed">
                Nuestro sitio web utiliza cookies esenciales para el funcionamiento correcto de la plataforma y para
                mejorar tu experiencia de navegación. También utilizamos herramientas de análisis para entender cómo los
                visitantes interactúan con nuestro sitio.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">7. Tus derechos</h2>
              <p className="text-foreground/90 leading-relaxed mb-4">Tienes derecho a:</p>
              <ul className="list-disc list-inside space-y-2 text-foreground/90">
                <li>Acceder a tu información personal que tenemos almacenada</li>
                <li>Solicitar corrección de datos incorrectos</li>
                <li>Solicitar eliminación de tus datos (después del evento)</li>
                <li>Oponerte al procesamiento de tus datos para ciertos fines</li>
                <li>Retirar tu consentimiento en cualquier momento</li>
              </ul>
              <p className="text-foreground/90 leading-relaxed mt-4">
                Para ejercer estos derechos, contáctanos por WhatsApp o correo electrónico.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">8. Retención de datos</h2>
              <p className="text-foreground/90 leading-relaxed">
                Conservamos tu información personal durante el tiempo necesario para cumplir con los propósitos para los
                que fue recopilada, incluidas las obligaciones legales, contables y de reporte. Después del evento,
                podemos mantener ciertos datos para fines de archivo y mejora de servicios futuros.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">9. Fotografías y videos</h2>
              <p className="text-foreground/90 leading-relaxed">
                Durante el evento se pueden tomar fotografías y videos. Si apareces en ellas y no deseas que sean
                utilizadas, puedes solicitarnos su eliminación contactándonos después del evento.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">10. Cambios a esta política</h2>
              <p className="text-foreground/90 leading-relaxed">
                Nos reservamos el derecho de actualizar esta política de privacidad. Cualquier cambio será publicado en
                esta página con la fecha de actualización correspondiente.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">11. Contacto</h2>
              <p className="text-foreground/90 leading-relaxed">
                Si tienes preguntas sobre esta política de privacidad o sobre cómo manejamos tus datos, contáctanos por
                WhatsApp o correo electrónico. Responderemos a tu solicitud en un plazo máximo de 15 días hábiles.
              </p>
            </section>
          </div>
        </Card>
      </div>
    </div>
  )
}
