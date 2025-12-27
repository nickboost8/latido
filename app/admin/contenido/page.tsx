"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { createClient } from "@/lib/supabase/client"
import { Save, Loader2, Plus, Trash2 } from "lucide-react"
import { toast } from "sonner"

type ContentSection = {
  id: string
  section_key: string
  content: any
}

export default function AdminContenidoPage() {
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [sections, setSections] = useState<Record<string, ContentSection>>({})

  // Load content on mount
  useEffect(() => {
    loadContent()
  }, [])

  const loadContent = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("content_sections")
        .select("*")
        .eq("active", true)

      if (error) throw error

      const sectionsMap: Record<string, ContentSection> = {}
      data?.forEach((section) => {
        sectionsMap[section.section_key] = section
      })
      setSections(sectionsMap)
    } catch (error) {
      console.error("Error loading content:", error)
      toast.error("Error al cargar contenido")
    } finally {
      setLoading(false)
    }
  }

  const handleSave = async (key: string, content: any) => {
    setSaving(true)
    try {
      const supabase = createClient()

      const currentSection = sections[key]

      if (currentSection) {
        // Update existing
        const { error } = await supabase
          .from("content_sections")
          .update({ content, updated_at: new Date().toISOString() })
          .eq("id", currentSection.id)

        if (error) throw error
      } else {
        // Create new
        const { data, error } = await supabase
          .from("content_sections")
          .insert({ section_key: key, content, active: true })
          .select()
          .single()

        if (error) throw error

        setSections(prev => ({ ...prev, [key]: data }))
      }

      toast.success("Contenido guardado exitosamente")
      // Update local state to reflect changes
      setSections(prev => ({
        ...prev,
        [key]: { ...prev[key], content, section_key: key } as ContentSection
      }))

    } catch (error) {
      console.error("Error saving content:", error)
      toast.error("Error al guardar contenido")
    } finally {
      setSaving(false)
    }
  }

  // --- Handlers for specific sections ---

  const updateHero = (field: string, value: string) => {
    const current = sections["hero"]?.content || {}
    const updated = { ...current, [field]: value }
    // Optimistic update for UI responsiveness
    setSections(prev => ({
      ...prev,
      hero: { ...prev.hero, content: updated } as ContentSection
    }))
  }

  const updateNarrative = (field: string, value: string) => {
    const current = sections["narrative"]?.content || {}
    const updated = { ...current, [field]: value }
    setSections(prev => ({
      ...prev,
      narrative: { ...prev.narrative, content: updated } as ContentSection
    }))
  }

  const updateFaq = (index: number, field: "question" | "answer", value: string) => {
    const current = sections["faq"]?.content || { items: [] }
    const items = [...(current.items || [])]
    items[index] = { ...items[index], [field]: value }

    setSections(prev => ({
      ...prev,
      faq: { ...prev.faq, content: { ...current, items } } as ContentSection
    }))
  }

  const addFaqItem = () => {
    const current = sections["faq"]?.content || { items: [] }
    const items = [...(current.items || []), { question: "", answer: "" }]

    setSections(prev => ({
      ...prev,
      faq: { ...prev.faq, content: { ...current, items } } as ContentSection
    }))
  }

  const removeFaqItem = (index: number) => {
    const current = sections["faq"]?.content || { items: [] }
    const items = [...(current.items || [])]
    items.splice(index, 1)
    setSections(prev => ({
      ...prev,
      faq: { ...prev.faq, content: { ...current, items } } as ContentSection
    }))
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }

  return (
    <div className="max-w-4xl space-y-6">
      <div>
        <h2 className="font-serif text-2xl mb-1">Gestión de Contenido</h2>
        <p className="text-muted-foreground">Edita los textos de la página principal</p>
      </div>

      <Tabs defaultValue="hero" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-muted/50">
          <TabsTrigger value="hero">Hero</TabsTrigger>
          <TabsTrigger value="narrative">Narrativa</TabsTrigger>
          <TabsTrigger value="faq">Preguntas</TabsTrigger>
          <TabsTrigger value="gallery">Galería</TabsTrigger>
        </TabsList>

        {/* HERO SECTION */}
        <TabsContent value="hero">
          <Card className="glass p-6 space-y-4">
            <div className="space-y-2">
              <Label>Título Principal</Label>
              <Input
                value={sections["hero"]?.content?.title || ""}
                onChange={(e) => updateHero("title", e.target.value)}
                placeholder="Ej: LATIDO"
              />
            </div>
            <div className="space-y-2">
              <Label>Subtítulo / Fecha</Label>
              <Input
                value={sections["hero"]?.content?.subtitle || ""}
                onChange={(e) => updateHero("subtitle", e.target.value)}
                placeholder="Ej: 3 de enero 2026 | Guatavita"
              />
            </div>
            <div className="space-y-2">
              <Label>Texto Botón</Label>
              <Input
                value={sections["hero"]?.content?.ctaText || ""}
                onChange={(e) => updateHero("ctaText", e.target.value)}
                placeholder="Ej: Vivir la experiencia"
              />
            </div>
            <div className="pt-4">
              <Button disabled={saving} onClick={() => handleSave("hero", sections["hero"]?.content)}>
                {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Guardar Cambios
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* NARRATIVE SECTION */}
        <TabsContent value="narrative">
          <Card className="glass p-6 space-y-4">
            <div className="space-y-2">
              <Label>Título de Sección</Label>
              <Input
                value={sections["narrative"]?.content?.title || ""}
                onChange={(e) => updateNarrative("title", e.target.value)}
                placeholder="Ej: El Origen"
              />
            </div>
            <div className="space-y-2">
              <Label>Descripción</Label>
              <Textarea
                value={sections["narrative"]?.content?.description || ""}
                onChange={(e) => updateNarrative("description", e.target.value)}
                placeholder="Texto descriptivo..."
                rows={5}
              />
            </div>
            <div className="space-y-2">
              <Label>Frase Destacada (Quote)</Label>
              <Textarea
                value={sections["narrative"]?.content?.quote || ""}
                onChange={(e) => updateNarrative("quote", e.target.value)}
                placeholder="Cita inspiradora..."
                rows={3}
              />
            </div>
            <div className="pt-4">
              <Button disabled={saving} onClick={() => handleSave("narrative", sections["narrative"]?.content)}>
                {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Guardar Cambios
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* FAQ SECTION */}
        <TabsContent value="faq">
          <Card className="glass p-6 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium">Preguntas Frecuentes</h3>
              <Button size="sm" variant="outline" onClick={addFaqItem}>
                <Plus className="mr-2 h-4 w-4" /> Agregar Pregunta
              </Button>
            </div>

            <div className="space-y-4">
              {(sections["faq"]?.content?.items || []).map((item: any, index: number) => (
                <div key={index} className="p-4 border border-border rounded-lg space-y-3 bg-black/20">
                  <div className="flex justify-between">
                    <Label className="text-xs uppercase text-muted-foreground">Pregunta {index + 1}</Label>
                    <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => removeFaqItem(index)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                  <Input
                    value={item.question}
                    onChange={(e) => updateFaq(index, "question", e.target.value)}
                    placeholder="¿Pregunta?"
                  />
                  <Textarea
                    value={item.answer}
                    onChange={(e) => updateFaq(index, "answer", e.target.value)}
                    placeholder="Respuesta..."
                    rows={2}
                  />
                </div>
              ))}
            </div>

            <div className="pt-4">
              <Button disabled={saving} onClick={() => handleSave("faq", sections["faq"]?.content)}>
                {saving ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
                Guardar Cambios
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* GALLERY SECTION (Placeholder for now) */}
        <TabsContent value="gallery">
          <Card className="glass p-6">
            <p className="text-muted-foreground text-center py-8">
              La gestión de galería se implementará en una próxima iteración, conectando con el servicio de Media Assets.
            </p>
          </Card>
        </TabsContent>

      </Tabs>
    </div>
  )
}
