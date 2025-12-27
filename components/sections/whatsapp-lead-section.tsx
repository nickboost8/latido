"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { MessageCircle } from "lucide-react"

export function WhatsAppLeadSection() {
  const [name, setName] = useState("")
  const [whatsapp, setWhatsapp] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { toast } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!name || !whatsapp) {
      toast({
        title: "Campos incompletos",
        description: "Por favor completa tu nombre y WhatsApp",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    toast({
      title: "¡Listo!",
      description: "Te enviaremos todos los detalles por WhatsApp pronto.",
    })

    setName("")
    setWhatsapp("")
    setIsSubmitting(false)
  }

  return (
    <section className="py-24 px-4 bg-gradient-to-b from-background to-black/50">
      <div className="container mx-auto max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="glass p-8 md:p-12">
            <div className="flex items-center justify-center mb-6">
              <MessageCircle className="h-12 w-12 text-primary" />
            </div>

            <h2 className="font-serif text-3xl md:text-4xl text-center mb-4">¿Todavía no estás seguro?</h2>
            <p className="text-muted-foreground text-center mb-8">
              Si te nace venir, déjame tu WhatsApp y te mando el detalle.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Nombre</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Tu nombre"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="bg-background/50"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="whatsapp">WhatsApp</Label>
                <Input
                  id="whatsapp"
                  type="tel"
                  placeholder="+57 300 123 4567"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  className="bg-background/50"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                disabled={isSubmitting}
                className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
              >
                {isSubmitting ? "Enviando..." : "Envíame el detalle"}
              </Button>
            </form>
          </Card>
        </motion.div>
      </div>
    </section>
  )
}
