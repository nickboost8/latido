# RITMOS DEL CORAZÓN - Event Landing Page

Landing page completa para el evento RITMOS DEL CORAZÓN con integración Supabase.

## 🚀 Estado Actual

El sitio está funcionando con **datos de demostración** mientras configuras Supabase. Para activar la funcionalidad completa con base de datos real, sigue las instrucciones en `SETUP_INSTRUCCIONES.md`.

## ⚡ Funcionalidades

### Público (Landing Page)
- ✅ Hero con video y animaciones
- ✅ Secciones de experiencia y narrativa
- ✅ Timeline del evento (11:00 am - 8:00 pm)
- ✅ Sistema de tickets con selector de transporte
- ✅ Galería multimedia
- ✅ FAQ dinámica
- ✅ Formulario de captación WhatsApp
- ✅ Reproductor de música flotante
- ✅ CTA sticky con scroll

### Flujo de Compra
- ✅ Checkout con validación completa
- ✅ Integración con Supabase (crear órdenes reales)
- ✅ Página de confirmación con QR code
- ✅ Kit de bienvenida digital
- ✅ Estados de pago diferenciados

### Panel de Administración (`/admin`)
- ✅ Autenticación con Supabase Auth
- ✅ Dashboard con KPIs en tiempo real
- ✅ Gestión completa de eventos
- ✅ CRUD de tickets
- ✅ Gestión de ventas y órdenes
- ✅ Sistema de asistentes con check-in
- ✅ Gestión de cupones
- ✅ Administración de contenido
- ✅ Gestión de media assets

## 🔧 Configuración Necesaria

### 1. Ejecutar Scripts SQL (IMPORTANTE)

El sitio actualmente usa datos de demostración. Para activar Supabase:

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. Abre el **SQL Editor**
3. Ejecuta los scripts en este orden:
   - `scripts/001_create_tables.sql`
   - `scripts/002_setup_rls.sql`
   - `scripts/003_seed_data.sql`
   - `scripts/004_helper_functions.sql`

Ver instrucciones detalladas en `SETUP_INSTRUCCIONES.md`

### 2. Crear Usuario Admin

1. Ve a **Authentication > Users** en Supabase
2. Crea un nuevo usuario
3. Edita el usuario y agrega en **User Metadata**:
   ```json
   {
     "is_admin": true,
     "name": "Admin LATIDO"
   }
   ```

### 3. Actualizar app/page.tsx (Después de ejecutar scripts)

Una vez que hayas ejecutado todos los scripts SQL, descomenta el código en `app/page.tsx` para usar datos reales de Supabase en lugar de los datos de fallback.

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
