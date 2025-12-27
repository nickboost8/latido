"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { MapPin, Clock, Info } from "lucide-react"

export function TransportSection() {
  return (
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Transporte desde Bogotá</h2>
          <p className="text-muted-foreground text-lg">Para que llegues sin preocupaciones.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Card className="glass p-8 space-y-6">
            <div className="flex items-start gap-4">
              <MapPin className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Punto de encuentro</h3>
                <p className="text-muted-foreground">
                  Se confirmará y enviará por WhatsApp a quienes elijan transporte desde Bogotá.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Hora estimada de salida</h3>
                <p className="text-muted-foreground">
                  Salimos aproximadamente a las 15:00 desde Bogotá para llegar con calma.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Info className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-lg mb-2">Regreso</h3>
                <p className="text-muted-foreground">
                  El transporte de vuelta sale aproximadamente a las 22:00, llegando a Bogotá cerca de las 23:30.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
