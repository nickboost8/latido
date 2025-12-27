"use client"

import { motion } from "framer-motion"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

interface FAQItem {
  question: string
  answer: string
}

interface FAQSectionProps {
  faqData?: FAQItem[]
}

const defaultFaqs: FAQItem[] = [
  {
    question: "¿Qué incluye mi entrada?",
    answer:
      "Tu entrada incluye acceso a todas las experiencias sensoriales, kit de bienvenida digital (playlist + audio guiado + wallpaper), y código de invitación para futuros eventos.",
  },
  {
    question: "¿Cómo llego al evento?",
    answer:
      "Puedes elegir transporte incluido desde San José centro (punto de encuentro confirmado 48h antes) o llegar por cuenta propia. Hay parqueo disponible en el lugar.",
  },
  {
    question: "¿Qué debo llevar?",
    answer:
      "Ropa cómoda, zapatos para caminar, protector solar, gorra/sombrero y una botella de agua reutilizable. El evento es en espacio natural con algunas áreas techadas.",
  },
  {
    question: "¿Hay opciones vegetarianas/veganas?",
    answer:
      "Sí, todas las experiencias gastronómicas incluyen opciones vegetarianas. Indica tus restricciones alimentarias en el formulario de compra.",
  },
  {
    question: "¿Puedo cancelar mi compra?",
    answer:
      "Las cancelaciones son permitidas hasta 7 días antes del evento con reembolso del 80%. Después de esa fecha no hay reembolsos pero puedes transferir tu entrada a otra persona.",
  },
]

export function FAQSection({ faqData }: FAQSectionProps) {
  const faqs = faqData && Array.isArray(faqData) && faqData.length > 0 ? faqData : defaultFaqs

  return (
    <section className="py-24 px-4">
      <div className="container mx-auto max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-serif text-4xl md:text-5xl mb-4">Preguntas frecuentes</h2>
          <p className="text-muted-foreground text-lg">Todo lo que necesitas saber.</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="glass border border-border rounded-lg px-6">
                <AccordionTrigger className="text-left hover:text-primary">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  )
}
