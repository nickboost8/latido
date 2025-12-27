import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { Card } from "@/components/ui/card"

export const metadata = {
  title: "Términos y Condiciones | LATIDO",
  description: "Términos y condiciones del evento LATIDO",
}

export default function TerminosPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft className="h-4 w-4" />
          Volver al inicio
        </Link>

        <Card className="glass p-8 md:p-12">
          <h1 className="font-serif text-4xl md:text-5xl mb-4">Términos y Condiciones</h1>
          <p className="text-muted-foreground mb-8">Última actualización: Diciembre 2025</p>

          <div className="prose prose-invert prose-lg max-w-none space-y-8">
            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">1. Aceptación de términos</h2>
              <p className="text-foreground/90 leading-relaxed">
                Al adquirir una entrada para LATIDO, aceptas los presentes términos y condiciones. Te recomendamos
                leerlos detenidamente antes de completar tu compra.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">2. Naturaleza del evento</h2>
              <p className="text-foreground/90 leading-relaxed mb-4">
                LATIDO es una experiencia de bienestar y presencia que incluye interacción con caballos, música
                instrumental, comida y un compartir de cacao ceremonial opcional.
              </p>
              <p className="text-accent font-medium">
                Importante: Esta NO es una actividad terapéutica, médica, psicológica ni psiquiátrica. No reemplaza
                ningún tipo de tratamiento profesional de salud.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">3. Compra de entradas</h2>
              <ul className="list-disc list-inside space-y-2 text-foreground/90">
                <li>Las entradas son personales e intransferibles</li>
                <li>El pago se realiza en pesos colombianos (COP)</li>
                <li>Todas las entradas incluyen parqueadero</li>
                <li>El transporte desde Bogotá es opcional y debe seleccionarse al momento de la compra</li>
                <li>Los cupos son limitados y se asignan por orden de compra</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">4. Cambios y devoluciones</h2>
              <p className="text-foreground/90 leading-relaxed mb-2">
                <strong>Cambios:</strong> Puedes solicitar cambio de entrada hasta 48 horas antes del evento, sujeto a
                disponibilidad.
              </p>
              <p className="text-foreground/90 leading-relaxed">
                <strong>Devoluciones:</strong> Las devoluciones se evalúan caso por caso. Contáctanos por WhatsApp con
                mínimo 72 horas de anticipación.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">5. Requisitos y recomendaciones</h2>
              <ul className="list-disc list-inside space-y-2 text-foreground/90">
                <li>Calzado cerrado obligatorio para la interacción con caballos</li>
                <li>Ropa cómoda y abrigada (las noches en Guatavita son frescas)</li>
                <li>No se permite el ingreso bajo efectos de alcohol o sustancias psicoactivas</li>
                <li>Si tienes alguna condición médica especial, consúltanos antes de asistir</li>
                <li>Menores de edad deben asistir acompañados de un adulto responsable</li>
              </ul>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">6. Responsabilidades del participante</h2>
              <p className="text-foreground/90 leading-relaxed">
                El participante es responsable de su bienestar físico y emocional. Al inscribirte declaras estar en
                condiciones de salud adecuadas para participar en todas las actividades. LATIDO no se hace responsable
                por lesiones, accidentes o incidentes derivados de conductas imprudentes o no seguir las instrucciones
                del equipo.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">7. Transporte</h2>
              <p className="text-foreground/90 leading-relaxed">
                El transporte desde Bogotá es un servicio adicional opcional. El punto de encuentro se comunicará con 3
                días de anticipación. LATIDO no se responsabiliza por retrasos ajenos a su control. Si viajas por tu
                cuenta, el punto exacto del evento se comparte al confirmar tu cupo.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">8. Cancelación del evento</h2>
              <p className="text-foreground/90 leading-relaxed">
                En caso de fuerza mayor o condiciones climáticas adversas que impidan la realización segura del evento,
                LATIDO se reserva el derecho de reprogramar o cancelar. En ese caso, se ofrecerá cambio de fecha o
                reembolso del 100% del valor pagado.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">9. Uso de imagen</h2>
              <p className="text-foreground/90 leading-relaxed">
                Durante el evento se pueden tomar fotografías y videos con fines de registro y comunicación. Al
                participar, autorizas el uso de tu imagen para estos propósitos. Si no deseas ser fotografiado,
                infórmanos al inicio del evento.
              </p>
            </section>

            <section>
              <h2 className="font-serif text-2xl mb-4 text-primary">10. Contacto</h2>
              <p className="text-foreground/90 leading-relaxed">
                Para cualquier consulta sobre estos términos, contáctanos por WhatsApp o correo electrónico.
              </p>
            </section>
          </div>
        </Card>
      </div>
    </div>
  )
}
