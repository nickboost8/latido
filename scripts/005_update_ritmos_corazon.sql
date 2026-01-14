-- Update Event Data for RITMOS DEL CORAZÓN
-- This script updates the existing event and ticket types with the new branding and content

-- Update main event
UPDATE public.events SET
  name = 'Ritmos del Corazón',
  date = '2026-01-03',
  start_time = '09:00:00',
  end_time = '18:00:00',
  location = 'Guatavita-Sesquilé, Cundinamarca',
  exact_location = 'Finca privada entre Guatavita y Sesquilé. Coordenadas exactas compartidas al confirmar compra.',
  description = 'Donde el respeto nace en el silencio del potrero. Experiencia de doma racional sin violencia, contacto consciente con caballos y conexión genuina.',
  capacity = 12,
  includes = ARRAY[
    'Introducción a la doma racional',
    'Contacto descalzo con caballos',
    'Experiencia de silencio en el potrero',
    'Monta respetuosa guiada',
    'Refrigerio natural',
    'Material educativo digital'
  ],
  rules = ARRAY[
    'Evento apto para todos los niveles de experiencia',
    'Usar ropa cómoda y zapatos cerrados',
    'No se permite el uso de perfumes fuertes (respeto a los caballos)',
    'Mantener silencio durante las sesiones de observación',
    'Respetar las indicaciones de los instructores en todo momento',
    'Prohibido fumar en el área del evento'
  ],
  active = true
WHERE id = '00000000-0000-0000-0000-000000000001';

-- Delete old ticket types
DELETE FROM public.ticket_types
WHERE event_id = '00000000-0000-0000-0000-000000000001';

-- Insert new ticket types for Ritmos del Corazón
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
  '00000000-0000-0000-0000-000000000021',
  '00000000-0000-0000-0000-000000000001',
  'Iniciación al Silencio',
  'Para personas que quieren acercarse a los caballos por primera vez. Experiencia guiada de conexión respetuosa, contacto descalzo y primeros pasos en el lenguaje equino.',
  600000,
  600000,
  12,
  0,
  true,
  false,
  true,
  ARRAY[
    'Introducción a la doma racional',
    'Contacto guiado con caballos',
    'Experiencia de silencio en el potrero',
    'Observación de monta respetuosa',
    'Refrigerio natural incluido',
    'Material educativo digital',
    'Parqueadero incluido'
  ]
),
(
  '00000000-0000-0000-0000-000000000022',
  '00000000-0000-0000-0000-000000000001',
  'Doma Consciente',
  'Para personas con experiencia en caballos que desean aprender técnicas de doma racional sin violencia. Sesión práctica y profundización en el lenguaje equino.',
  700000,
  700000,
  12,
  0,
  true,
  false,
  true,
  ARRAY[
    'Todo lo de Iniciación al Silencio +',
    'Práctica de técnicas de doma racional',
    'Sesión de monta consciente',
    'Tiempo extendido con caballos',
    'Consultoría personalizada con instructor',
    'Experiencia en grupo íntimo',
    'Parqueadero incluido'
  ]
);

-- Update content sections
-- Update Hero Section
INSERT INTO public.content_sections (section_key, title, content, active) VALUES
('hero', 'Ritmos del Corazón',
'{"title": "Ritmos del Corazón", "subtitle": "Donde el respeto nace en el silencio del potrero", "ctaText": "Reserva tu experiencia"}'::jsonb,
true)
ON CONFLICT (section_key)
DO UPDATE SET
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  active = EXCLUDED.active;

-- Update Narrative Section
INSERT INTO public.content_sections (section_key, title, content, active) VALUES
('narrative', 'Ritmos del Corazón',
'{"title": "Ritmos del Corazón", "description": "En el silencio del potrero es donde comienza la verdadera conversación. Sin palabras, sin imposiciones, solo presencia. Aquí aprenderás que el respeto con los caballos nace cuando dejamos de hablar y empezamos a escuchar.\\n\\nLa doma racional es el camino: sin violencia, sin fuerza, solo comprensión. Descalzos sobre la tierra que ellos conocen, aprenderemos su lenguaje, el lenguaje del cuerpo, de la paciencia, del tiempo que no corre.", "quote": "Ahí arranca el respeto, en el silencio del potrero."}'::jsonb,
true)
ON CONFLICT (section_key)
DO UPDATE SET
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  active = EXCLUDED.active;

-- Update FAQ Section
INSERT INTO public.content_sections (section_key, title, content, active) VALUES
('faq', 'Preguntas Frecuentes',
'[
  {
    "question": "¿Necesito experiencia previa con caballos?",
    "answer": "No es necesario. Tenemos dos experiencias: ''Iniciación al Silencio'' para principiantes totales, y ''Doma Consciente'' para quienes ya tienen experiencia. Ambas son guiadas por instructores especializados en doma racional."
  },
  {
    "question": "¿Qué es la doma racional?",
    "answer": "Es un método de entrenamiento y conexión con caballos basado en el respeto, sin violencia ni imposición. Se fundamenta en entender el lenguaje corporal del caballo y establecer una comunicación basada en la confianza mutua."
  },
  {
    "question": "¿Es seguro para principiantes?",
    "answer": "Completamente. Los caballos con los que trabajamos están entrenados específicamente para este tipo de experiencias. Además, estarás acompañado en todo momento por instructores profesionales que guiarán cada paso."
  },
  {
    "question": "¿Qué significa ''contacto descalzo''?",
    "answer": "Es una práctica de conexión donde te quitas el calzado para sentir directamente la tierra del potrero, la misma que los caballos conocen. Esta sensación física ayuda a crear una conexión más profunda con el entorno y con los animales."
  },
  {
    "question": "¿Qué debo llevar?",
    "answer": "Ropa cómoda y flexible (pantalón largo recomendado), zapatos cerrados y cómodos para caminar, protector solar, gorra o sombrero, y una botella de agua. IMPORTANTE: Evita perfumes o colonias fuertes, ya que pueden incomodar a los caballos."
  },
  {
    "question": "¿Cuál ticket es para mí?",
    "answer": "Si nunca has tenido contacto cercano con caballos o es tu primera vez, elige ''Iniciación al Silencio''. Si ya tienes experiencia montando o trabajando con caballos y quieres aprender técnicas de doma racional, elige ''Doma Consciente''."
  },
  {
    "question": "¿Cómo llego al evento?",
    "answer": "El evento se realiza en una finca privada entre Guatavita y Sesquilé, Cundinamarca. Las coordenadas exactas y direcciones detalladas se comparten al confirmar tu compra. Hay parqueadero disponible en el lugar."
  },
  {
    "question": "¿Puedo cancelar mi compra?",
    "answer": "Las cancelaciones son permitidas hasta 7 días antes del evento con reembolso del 80%. Después de esa fecha no hay reembolsos, pero puedes transferir tu entrada a otra persona contactándonos por WhatsApp."
  }
]'::jsonb, true)
ON CONFLICT (section_key)
DO UPDATE SET
  title = EXCLUDED.title,
  content = EXCLUDED.content,
  active = EXCLUDED.active;

-- Update media assets to point to placeholder paths
-- (Admin will upload real assets later via the panel)
UPDATE public.media_assets SET
  url = '/media/hero.mp4',
  alt_text = 'Video de caballos en el potrero - Ritmos del Corazón',
  active = true
WHERE key = 'hero_video';

UPDATE public.media_assets SET
  url = '/media/hero.jpg',
  alt_text = 'Caballos en silencio - Ritmos del Corazón',
  active = true
WHERE key = 'hero_image';

UPDATE public.media_assets SET
  url = '/audio/ritmos-01.mp3',
  alt_text = 'Música ambiente - Ritmos del Corazón',
  active = true
WHERE key = 'ambient_audio';

-- Update gallery images
UPDATE public.media_assets SET
  url = '/media/gallery-1.jpg',
  alt_text = 'Contacto respetuoso con caballos',
  active = true
WHERE key = 'gallery_1';

UPDATE public.media_assets SET
  url = '/media/gallery-2.jpg',
  alt_text = 'Silencio en el potrero',
  active = true
WHERE key = 'gallery_2';

UPDATE public.media_assets SET
  url = '/media/gallery-3.jpg',
  alt_text = 'Doma racional en práctica',
  active = true
WHERE key = 'gallery_3';

UPDATE public.media_assets SET
  url = '/media/gallery-4.jpg',
  alt_text = 'Experiencia descalza con caballos',
  active = true
WHERE key = 'gallery_4';

-- Add confirmation message
DO $$
BEGIN
  RAISE NOTICE '✅ Base de datos actualizada para RITMOS DEL CORAZÓN';
  RAISE NOTICE '📅 Evento: 3 de enero 2026, 9:00-18:00';
  RAISE NOTICE '👥 Capacidad: 12 personas (cupos unificados)';
  RAISE NOTICE '🎫 Tickets:';
  RAISE NOTICE '   - Iniciación al Silencio: $600.000 COP';
  RAISE NOTICE '   - Doma Consciente: $700.000 COP';
  RAISE NOTICE '';
  RAISE NOTICE '⚠️  Siguiente paso: Subir media assets desde el panel admin';
END $$;
