"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"

const timeline = [
  {
    time: "11:00",
    title: "Bienvenida",
    description: "Llegada y reconocimiento del espacio",
  },
  {
    time: "11:30",
    title: "Encuentro con caballos",
    description: "Interacción guiada y respetuosa",
  },
  {
    time: "14:00",
    title: "Demostración",
    description: "Momentos de belleza y presencia",
  },
  {
    time: "16:00",
    title: "Música y comida",
    description: "Compartir en comunidad",
  },
  {
    time: "19:00",
    title: "Cacao y cierre",
    description: "Integración y despedida cálida",
  },
]

export function TimelineSection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-black/50 to-background">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4">El día</h2>
          <p className="text-muted-foreground text-lg">Cinco momentos para volver a ti.</p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-transparent" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-center gap-8 ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className="flex-1 hidden md:block" />

                {/* Timeline dot */}
                <div className="relative flex-shrink-0">
                  <div className="w-4 h-4 rounded-full bg-primary ring-4 ring-background" />
                </div>

                <Card className="flex-1 glass p-6">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-primary font-semibold text-lg">{item.time}</span>
                    <h3 className="font-semibold text-xl">{item.title}</h3>
                  </div>
                  <p className="text-muted-foreground">{item.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
