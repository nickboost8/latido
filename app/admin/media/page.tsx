"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ImageIcon, Video, Music, Plus, Trash2, Eye, EyeOff } from "lucide-react"

export default function MediaPage() {
  const [mediaAssets, setMediaAssets] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadMedia()
  }, [])

  const loadMedia = async () => {
    try {
      const response = await fetch("/api/admin/media")
      const data = await response.json()
      setMediaAssets(data)
    } catch (error) {
      console.error("[v0] Error loading media:", error)
    } finally {
      setLoading(false)
    }
  }

  const getIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="h-5 w-5" />
      case "audio":
        return <Music className="h-5 w-5" />
      default:
        return <ImageIcon className="h-5 w-5" />
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Cargando media...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Media</h1>
          <p className="text-muted-foreground">Administra imágenes, videos y audio del sitio</p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Agregar Media
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList>
          <TabsTrigger value="all">Todos</TabsTrigger>
          <TabsTrigger value="image">Imágenes</TabsTrigger>
          <TabsTrigger value="video">Videos</TabsTrigger>
          <TabsTrigger value="audio">Audio</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mediaAssets.map((media) => (
              <Card key={media.id} className="glass p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {getIcon(media.type)}
                    <span className="font-medium text-sm">{media.key}</span>
                  </div>
                  <Badge variant={media.active ? "default" : "secondary"}>{media.active ? "Activo" : "Inactivo"}</Badge>
                </div>

                <div className="aspect-video bg-muted rounded-lg mb-3 flex items-center justify-center">
                  {media.type === "image" ? (
                    <img
                      src={media.url || "/placeholder.svg"}
                      alt={media.alt_text || media.key}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <div className="text-muted-foreground">{getIcon(media.type)}</div>
                  )}
                </div>

                <p className="text-xs text-muted-foreground mb-3 truncate">{media.url}</p>

                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                    {media.active ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                  <Button variant="outline" size="sm" className="flex-1 text-red-500 bg-transparent">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {mediaAssets.length === 0 && (
        <Card className="glass p-12 text-center">
          <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No hay media</h3>
          <p className="text-muted-foreground mb-4">Comienza agregando tu primera imagen, video o audio</p>
          <Button>
            <Plus className="h-4 w-4 mr-2" />
            Agregar Media
          </Button>
        </Card>
      )}
    </div>
  )
}
