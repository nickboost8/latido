# RITMOS DEL CORAZÓN - Event Landing Page

Landing page completa para el evento RITMOS DEL CORAZÓN con integración Supabase.

## 🚀 Estado Actual

✅ **Código actualizado a RITMOS DEL CORAZÓN** (rama: `feature/ritmos-del-corazon`)

Para activar completamente el sitio, sigue las instrucciones en **`CONFIGURACION_RITMOS.md`**:
1. Ejecutar script SQL de actualización
2. Configurar Supabase Storage
3. Subir media assets desde panel admin

## ⚡ Funcionalidades

### Público (Landing Page)
- ✅ Hero con video y animaciones (9:00 am - 6:00 pm)
- ✅ Narrativa de doma racional y respeto con caballos
- ✅ Experience Section con 4 pilares: Silencio, Contacto, Respeto, Lenguaje
- ✅ Timeline del evento con 7 momentos (9:00-18:00)
- ✅ Sistema de tickets con cupos unificados (12 personas totales)
- ✅ Selector de transporte configurable (actualmente desactivado)
- ✅ Galería multimedia desde Supabase Storage
- ✅ FAQ con 8 preguntas sobre doma racional
- ✅ Formulario de captación WhatsApp
- ✅ Reproductor de música flotante
- ✅ CTA sticky con scroll

### Flujo de Compra
- ✅ Checkout con validación completa (formato COP)
- ✅ Validación de cupos unificados (máximo 12 personas)
- ✅ Integración con Supabase (crear órdenes reales)
- ✅ Generación de número de orden: RITMOS-XXXXX-XXXX
- ✅ Página de confirmación con QR code
- ✅ Kit de bienvenida digital personalizado
- ✅ Estados de pago diferenciados

### Panel de Administración (`/admin`)
- ✅ Autenticación con Supabase Auth
- ✅ Dashboard con KPIs en tiempo real y contador de cupos globales
- ✅ Gestión completa de eventos (fecha, ubicación, capacidad unificada)
- ✅ CRUD de tickets con configuración de transporte
- ✅ Gestión de ventas y órdenes (formato COP)
- ✅ Sistema de asistentes con check-in QR
- ✅ Gestión de cupones de descuento
- ✅ Administración de contenido dinámico (Hero, Narrative, FAQ)
- ✅ Gestión de media assets con upload a Supabase Storage

## 🔧 Configuración para RITMOS DEL CORAZÓN

**⚠️ IMPORTANTE:** Si ya ejecutaste los scripts iniciales (001-004), ahora necesitas actualizar a RITMOS DEL CORAZÓN.

Ver guía completa en: **`CONFIGURACION_RITMOS.md`**

### Pasos Rápidos:

1. **Ejecutar script de actualización:**
   - Ve a Supabase SQL Editor
   - Ejecuta `scripts/005_update_ritmos_corazon.sql`

2. **Configurar Supabase Storage:**
   - Crea bucket público `event-media`
   - Configura políticas de acceso (ver CONFIGURACION_RITMOS.md)

3. **Subir media assets:**
   - Accede a `/admin/media`
   - Sube tus imágenes/videos de caballos con las keys especificadas

### Si es tu primera vez configurando:

Ejecuta los scripts base primero:
1. `scripts/001_create_tables.sql`
2. `scripts/002_setup_rls.sql`
3. `scripts/003_seed_data.sql`
4. `scripts/004_helper_functions.sql`
5. `scripts/005_update_ritmos_corazon.sql` ← **Actualiza a RITMOS**

Y luego crea tu usuario admin con `is_admin: true` en user metadata.

## 🗂️ Estructura del Proyecto

```
app/
├── page.tsx                          # Landing page (actualmente con fallback data)
├── checkout/page.tsx                 # Flujo de compra
├── confirmacion/page.tsx             # Confirmación de orden
├── admin/                            # Panel de administración
│   ├── login/page.tsx
│   ├── page.tsx                      # Dashboard
│   ├── evento/page.tsx
│   ├── tickets/page.tsx
│   ├── ventas/page.tsx
│   ├── asistentes/page.tsx
│   ├── checkin/page.tsx
│   ├── codigos/page.tsx
│   ├── contenido/page.tsx
│   └── media/page.tsx
├── api/
│   ├── orders/
│   │   ├── create/route.ts          # Crear órdenes
│   │   └── [orderNumber]/route.ts   # Consultar órdenes
│   └── admin/
│       └── media/route.ts
components/
├── sections/                         # Secciones de la landing
├── admin/                            # Componentes admin
├── ui/                               # Componentes UI (shadcn)
└── ...
lib/
├── supabase/
│   ├── client.ts                     # Cliente browser
│   ├── server.ts                     # Cliente server
│   └── middleware.ts                 # Auth middleware
├── services/supabase/                # Servicios de datos
│   ├── event.service.ts
│   ├── ticket.service.ts
│   ├── order.service.ts
│   ├── attendee.service.ts
│   ├── coupon.service.ts
│   ├── media.service.ts
│   └── content.service.ts
└── types/
    └── database.ts                   # Tipos TypeScript
scripts/
├── 001_create_tables.sql
├── 002_setup_rls.sql
├── 003_seed_data.sql
└── 004_helper_functions.sql
```

## 🔐 Seguridad (RLS)

El sistema implementa Row Level Security con:

- **Público**: Puede leer datos activos y crear órdenes
- **Admin**: Acceso completo a todas las operaciones
- **Compradores pagados**: Pueden ver ubicación exacta del evento

## 📝 Notas Importantes

1. **Datos de Demostración**: El sitio funciona con datos hardcoded hasta que ejecutes los scripts SQL
2. **Variables de Entorno**: Ya configuradas desde Supabase integration
3. **Middleware**: Protege rutas `/admin/*` automáticamente
4. **Ubicación Exacta**: Solo visible para admin y compradores con status "paid"

## 🐛 Solución de Problemas

**Error: "Could not find the table 'public.events'"**
- Causa: Scripts SQL no ejecutados
- Solución: Ejecuta los 4 scripts en orden

**No puedo acceder a /admin**
- Causa: Usuario sin permisos admin
- Solución: Agrega `is_admin: true` en user metadata

**La landing muestra datos de ejemplo**
- Causa: Normal hasta ejecutar scripts SQL
- Solución: Ejecuta scripts y actualiza `app/page.tsx`

Ver más en `SETUP_INSTRUCCIONES.md`
