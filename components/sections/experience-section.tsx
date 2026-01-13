"use client"

import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Ear, Hand, Heart, Sparkles } from "lucide-react"

const experiences = [
  {
    icon: Ear,
    title: "Silencio",
    description: "La primera conversación no tiene palabras. Aprendemos a estar presentes.",
  },
  {
    icon: Hand,
    title: "Contacto",
    description: "Descalzos, sentimos la tierra que ellos conocen. Conexión genuina.",
  },
  {
    icon: Heart,
    title: "Respeto",
    description: "Doma racional: sin violencia, sin imposición. Solo comprensión mutua.",
  },
  {
    icon: Sparkles,
    title: "Lenguaje",
    description: "Aprendemos a escuchar lo que no se dice. El lenguaje del cuerpo.",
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
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Los cuatro pilares</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            La experiencia se construye sobre estos fundamentos de conexión y respeto.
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
