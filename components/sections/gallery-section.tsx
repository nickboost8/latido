"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Play } from "lucide-react"

const images = [
  { src: "/media/gallery-1.jpg", alt: "Caballos en Latido" },
  { src: "/media/gallery-2.jpg", alt: "Momento de conexión" },
  { src: "/media/gallery-3.jpg", alt: "Atardecer en Guatavita" },
  { src: "/media/gallery-4.jpg", alt: "Espacio del evento" },
]

export function GallerySection() {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-black/50 to-background">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Un vistazo</h2>
          <p className="text-muted-foreground text-lg">Imágenes del espacio y la experiencia.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Video highlight - takes 2 columns on lg */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 lg:row-span-2 relative aspect-video lg:aspect-auto overflow-hidden rounded-lg group cursor-pointer"
          >
            <Image
              src="/media/video-thumb.jpg"
              alt="Video highlight"
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Play className="h-8 w-8 text-primary-foreground ml-1" fill="currentColor" />
              </div>
            </div>
          </motion.div>

          {/* Images */}
          {images.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative aspect-square overflow-hidden rounded-lg group cursor-pointer"
            >
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
