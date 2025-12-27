"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, Calendar, ParkingSquare, Users, Clock } from "lucide-react"

interface HeroSectionProps {
  content?: {
    title?: string
    subtitle?: string
    ctaText?: string
  }
}

export function HeroSection({ content }: HeroSectionProps) {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
  }

  const title = content?.title || "Nos vemos para un día de Latido."
  const subtitle = content?.subtitle || "Caballos. Música instrumental. Comida deliciosa. Cacao para cerrar."
  const ctaText = content?.ctaText || "Reservar mi cupo"

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover opacity-40"
          poster="/media/hero.jpg"
        >
          <source src="/media/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-4xl mx-auto space-y-8"
        >
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl text-balance leading-tight">
            {title.includes("Latido") ? (
              <>
                {title.split("Latido")[0]} <span className="text-primary italic">Latido</span>{title.split("Latido")[1]}
              </>
            ) : (
              title
            )}
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-xl md:text-2xl text-muted-foreground text-balance"
          >
            {subtitle}
          </motion.p>

          {/* Info Chips */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/30 bg-black/20 backdrop-blur">
              <MapPin className="h-4 w-4 mr-2" />
              Guatavita–Sesquilé
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/30 bg-black/20 backdrop-blur">
              <Calendar className="h-4 w-4 mr-2" />3 de enero 2026
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/30 bg-black/20 backdrop-blur">
              <Clock className="h-4 w-4 mr-2" />
              11:00 am – 8:00 pm
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm border-primary/30 bg-black/20 backdrop-blur">
              <ParkingSquare className="h-4 w-4 mr-2" />
              Parqueadero incluido
            </Badge>
            <Badge variant="outline" className="px-4 py-2 text-sm border-accent/40 bg-accent/10 backdrop-blur">
              <Users className="h-4 w-4 mr-2" />
              Cupos limitados
            </Badge>
          </motion.div>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button
              size="lg"
              onClick={() => scrollToSection("tickets")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg rounded-full"
            >
              {ctaText}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("experience")}
              className="border-primary/30 hover:bg-primary/10 px-8 py-6 text-lg rounded-full"
            >
              Ver cómo es
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="w-6 h-10 border-2 border-primary/40 rounded-full flex items-start justify-center p-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-primary rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  )
}
