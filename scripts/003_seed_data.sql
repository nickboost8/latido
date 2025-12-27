-- Seed Initial Data for LATIDO

-- Insert main event
INSERT INTO public.events (
  id,
  name,
  date,
  start_time,
  end_time,
  location,
  exact_location,
  description,
  capacity,
  includes,
  rules,
  active
) VALUES (
  '00000000-0000-0000-0000-000000000001',
  'LATIDO',
  '2025-02-22',
  '11:00:00',
  '20:00:00',
  'Escazú, San José',
  'Finca Vista Hermosa, Escazú, coordenadas exactas: 9.9167° N, 84.1333° W',
  'Una experiencia sensorial única que conecta arte, naturaleza y música en un viaje de 9 horas',
  300,
  ARRAY['Acceso a todas las experiencias', 'Kit de bienvenida digital', 'Playlist exclusiva', 'Audio guiado', 'Código de invitación futuro'],
  ARRAY['Evento para mayores de 18 años', 'No se permite el ingreso de mascotas', 'Respetar los espacios naturales', 'Prohibido fumar en áreas cerradas'],
  true
) ON CONFLICT (id) DO NOTHING;

-- Insert ticket types
INSERT INTO public.ticket_types (
  id,
  event_id,
  name,
  description,
  price_without_transport,
  price_with_transport,
  quota,
  sold,
  active,
  includes_transport,
  includes_parking,
  features
) VALUES 
(
  '00000000-0000-0000-0000-000000000011',
  '00000000-0000-0000-0000-000000000001',
  'Explorador',
  'Experiencia completa con acceso a todas las áreas',
  45000,
  52000,
  150,
  0,
  true,
  false,
  true,
  ARRAY['Acceso completo', 'Kit digital', 'Playlist', 'Audio guiado']
),
(
  '00000000-0000-0000-0000-000000000012',
  '00000000-0000-0000-0000-000000000001',
  'Pionero',
  'Incluye experiencias premium y acceso prioritario',
  75000,
  82000,
  100,
  0,
  true,
  false,
  true,
  ARRAY['Acceso prioritario', 'Áreas premium', 'Kit extendido', 'Contenido exclusivo']
),
(
  '00000000-0000-0000-0000-000000000013',
  '00000000-0000-0000-0000-000000000001',
  'Visionario',
  'Experiencia VIP con todos los beneficios',
  120000,
  127000,
  50,
  0,
  true,
  false,
  true,
  ARRAY['Acceso VIP', 'Meet & greet', 'Kit premium', 'Invitación próximo evento']
) ON CONFLICT (id) DO NOTHING;

-- Insert sample media assets
INSERT INTO public.media_assets (key, type, url, alt_text, active) VALUES
('hero_video', 'video', '/media/hero.mp4', 'Video principal LATIDO', true),
('hero_image', 'image', '/media/hero.jpg', 'Imagen hero LATIDO', true),
('ambient_audio', 'audio', '/audio/latido-01.mp3', 'Música ambiente LATIDO', true),
('gallery_1', 'image', '/media/gallery-1.jpg', 'Galería imagen 1', true),
('gallery_2', 'image', '/media/gallery-2.jpg', 'Galería imagen 2', true),
('gallery_3', 'image', '/media/gallery-3.jpg', 'Galería imagen 3', true),
('gallery_4', 'image', '/media/gallery-4.jpg', 'Galería imagen 4', true)
ON CONFLICT (key) DO NOTHING;

-- Insert FAQ content
INSERT INTO public.content_sections (section_key, title, content, active) VALUES
('faq', 'Preguntas Frecuentes', 
'[
  {
    "question": "¿Qué incluye mi entrada?",
    "answer": "Tu entrada incluye acceso a todas las experiencias sensoriales, kit de bienvenida digital (playlist + audio guiado + wallpaper), y código de invitación para futuros eventos."
  },
  {
    "question": "¿Cómo llego al evento?",
    "answer": "Puedes elegir transporte incluido desde San José centro (punto de encuentro confirmado 48h antes) o llegar por cuenta propia. Hay parqueo disponible en el lugar."
  },
  {
    "question": "¿Qué debo llevar?",
    "answer": "Ropa cómoda, zapatos para caminar, protector solar, gorra/sombrero y una botella de agua reutilizable. El evento es en espacio natural con algunas áreas techadas."
  },
  {
    "question": "¿Hay opciones vegetarianas/veganas?",
    "answer": "Sí, todas las experiencias gastronómicas incluyen opciones vegetarianas. Indica tus restricciones alimentarias en el formulario de compra."
  },
  {
    "question": "¿Puedo cancelar mi compra?",
    "answer": "Las cancelaciones son permitidas hasta 7 días antes del evento con reembolso del 80%. Después de esa fecha no hay reembolsos pero puedes transferir tu entrada a otra persona."
  }
]'::jsonb, true)
ON CONFLICT (section_key) DO NOTHING;
