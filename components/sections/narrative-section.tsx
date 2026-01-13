"use client"

import { motion } from "framer-motion"

interface NarrativeSectionProps {
  content?: {
    title?: string
    description?: string
    quote?: string
  }
}

export function NarrativeSection({ content }: NarrativeSectionProps) {
  const title = content?.title || "Ritmos del Corazón"
  const description = content?.description || "En el silencio del potrero es donde comienza la verdadera conversación. Sin palabras, sin imposiciones, solo presencia. Aquí aprenderás que el respeto con los caballos nace cuando dejamos de hablar y empezamos a escuchar.\n\nLa doma racional es el camino: sin violencia, sin fuerza, solo comprensión. Descalzos sobre la tierra que ellos conocen, aprenderemos su lenguaje, el lenguaje del cuerpo, de la paciencia, del tiempo que no corre."
  const quote = content?.quote || '"Ahí arranca el respeto, en el silencio del potrero."'

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <div className="container mx-auto max-w-3xl text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="space-y-6"
        >
          <div className="relative">
            {/* ECG Line */}
            <svg
              className="w-full h-16 mb-6 opacity-30"
              viewBox="0 0 400 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <motion.path
                d="M0 30 L80 30 L90 10 L95 50 L100 30 L180 30 L190 15 L195 45 L200 30 L400 30"
                stroke="currentColor"
                strokeWidth="2"
                className="text-accent"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            </svg>
          </div>

          <h2 className="font-serif text-3xl md:text-4xl text-primary">{title}</h2>

          <div className="prose prose-invert prose-lg mx-auto">
            <p className="text-foreground/90 leading-relaxed text-balance whitespace-pre-wrap">
              {description}
            </p>
            <p className="text-muted-foreground leading-relaxed text-balance italic">
              {quote}
            </p>
          </div>
        </motion.div>
      </div>

      {/* Background accent */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      </div>
    </section>
  )
}
