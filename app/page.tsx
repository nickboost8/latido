import { HeroSection } from "@/components/sections/hero-section"
import { ExperienceSection } from "@/components/sections/experience-section"
import { NarrativeSection } from "@/components/sections/narrative-section"
import { TimelineSection } from "@/components/sections/timeline-section"
import { TicketsSection } from "@/components/sections/tickets-section"
import { TransportSection } from "@/components/sections/transport-section"
import { GallerySection } from "@/components/sections/gallery-section"
import { FAQSection } from "@/components/sections/faq-section"
import { WhatsAppLeadSection } from "@/components/sections/whatsapp-lead-section"
import { Footer } from "@/components/sections/footer"
import { MusicPlayer } from "@/components/music-player"
import { StickyCTA } from "@/components/sticky-cta"
import { getActiveEvent, getActiveTickets } from "@/lib/services/supabase/public.service"
import { getAllContent } from "@/lib/services/supabase/content.service"

const FALLBACK_EVENT_ID = "00000000-0000-0000-0000-000000000001"

const FALLBACK_TICKETS = [
  {
    id: "00000000-0000-0000-0000-000000000011",
    event_id: FALLBACK_EVENT_ID,
    name: "Explorador",
    description: "Experiencia completa con acceso a todas las áreas",
    price_without_transport: 45000,
    price_with_transport: 52000,
    quota: 150,
    sold: 0,
    active: true,
    includes_transport: false,
    includes_parking: true,
    features: ["Acceso completo", "Kit digital", "Playlist", "Audio guiado"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "00000000-0000-0000-0000-000000000012",
    event_id: FALLBACK_EVENT_ID,
    name: "Pionero",
    description: "Incluye experiencias premium y acceso prioritario",
    price_without_transport: 75000,
    price_with_transport: 82000,
    quota: 100,
    sold: 0,
    active: true,
    includes_transport: false,
    includes_parking: true,
    features: ["Acceso prioritario", "Áreas premium", "Kit extendido", "Contenido exclusivo"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "00000000-0000-0000-0000-000000000013",
    event_id: FALLBACK_EVENT_ID,
    name: "Visionario",
    description: "Experiencia VIP con todos los beneficios",
    price_without_transport: 120000,
    price_with_transport: 127000,
    quota: 50,
    sold: 0,
    active: true,
    includes_transport: false,
    includes_parking: true,
    features: ["Acceso VIP", "Meet & greet", "Kit premium", "Invitación próximo evento"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
]

export default async function HomePage() {
  const event = await getActiveEvent()
  const eventId = event?.id || FALLBACK_EVENT_ID
  const eventCapacity = event?.capacity || 12 // Default to 12 for Ritmos del Corazón

  const tickets = event ? await getActiveTickets(event.id) : []
  const finalTickets = tickets.length > 0 ? tickets : FALLBACK_TICKETS

  // Fetch dynamic content
  const contentSections = await getAllContent()

  const heroContent = contentSections.find(c => c.section_key === 'hero')?.content
  const narrativeContent = contentSections.find(c => c.section_key === 'narrative')?.content
  const faqContent = contentSections.find(c => c.section_key === 'faq')?.content

  // Parse FAQ items if they exist, otherwise undefined (component handles default)
  const faqData = faqContent?.items

  return (
    <main className="min-h-screen">
      <HeroSection content={heroContent} />
      <ExperienceSection />
      <NarrativeSection content={narrativeContent} />
      <TimelineSection />
      <TicketsSection tickets={finalTickets} eventId={eventId} eventCapacity={eventCapacity} />
      <TransportSection />
      <GallerySection />
      <FAQSection faqData={faqData} />
      <WhatsAppLeadSection />
      <Footer />
      <MusicPlayer />
      <StickyCTA />
    </main>
  )
}
