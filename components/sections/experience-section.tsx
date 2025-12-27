"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Heart, Music, Sparkles, Coffee } from "lucide-react"

const experiences = [
  {
    icon: Heart,
    title: "Interacción con caballos",
    description: "Una conexión guiada y respetuosa con estos seres nobles.",
  },
  {
    icon: Sparkles,
    title: "Demostración",
    description: "Momentos de presencia y belleza compartida.",
  },
  {
    icon: Music,
    title: "Música instrumental",
    description: "Sonidos que te llevan adentro, con cuidado.",
  },
  {
    icon: Coffee,
    title: "Compartir de cacao",
    description: "Un cierre cálido para integrar lo vivido.",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="py-24 px-4 bg-gradient-to-b from-background to-black/50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Lo que vas a vivir</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Cuatro momentos pensados para que vuelvas a sentir.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass p-6 h-full hover:border-primary/30 transition-all group">
                <exp.icon className="h-10 w-10 text-primary mb-4 group-hover:scale-110 transition-transform" />
                <h3 className="font-semibold text-lg mb-2">{exp.title}</h3>
                <p className="text-muted-foreground text-sm">{exp.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
