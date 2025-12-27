import Link from "next/link"
import { Heart } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-border bg-background py-12 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Heart className="h-6 w-6 text-accent animate-heartbeat" />
              <span className="font-serif text-2xl">LATIDO</span>
            </div>
            <p className="text-sm text-muted-foreground">Una noche de presencia y bienestar en Guatavita.</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Información</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#experience" className="hover:text-primary transition-colors">
                  La experiencia
                </Link>
              </li>
              <li>
                <Link href="#tickets" className="hover:text-primary transition-colors">
                  Tickets
                </Link>
              </li>
              <li>
                <Link href="/terminos" className="hover:text-primary transition-colors">
                  Términos y condiciones
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="hover:text-primary transition-colors">
                  Política de privacidad
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Contacto</h3>
            <p className="text-sm text-muted-foreground">
              Para dudas o información adicional, escríbenos por WhatsApp.
            </p>
          </div>
        </div>

        <div className="border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p className="mb-4 max-w-3xl mx-auto">
            <strong>Aviso importante:</strong> LATIDO es una experiencia de bienestar y presencia. No es terapia ni
            reemplaza atención médica, psicológica o psiquiátrica profesional. Si tienes alguna condición de salud,
            consulta con tu médico antes de participar.
          </p>
          <p>© {new Date().getFullYear()} LATIDO. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
