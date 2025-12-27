# Instrucciones de Configuración LATIDO + Supabase

## ⚠️ IMPORTANTE: Ejecutar Scripts SQL

Para que el sitio funcione completamente, debes ejecutar los scripts SQL en tu base de datos Supabase en el siguiente orden:

### Paso 1: Acceder al Editor SQL de Supabase

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. En el menú lateral, selecciona **SQL Editor**
3. Haz clic en **New Query**

### Paso 2: Ejecutar Scripts en Orden

Ejecuta cada script en este orden (copia y pega el contenido completo de cada archivo):

1. **`scripts/001_create_tables.sql`**
   - Crea todas las tablas: events, ticket_types, orders, attendees, coupons, media_assets, content_sections
   - Configura índices y triggers
   - ⏱️ Tiempo estimado: 5-10 segundos

2. **`scripts/002_setup_rls.sql`**
   - Habilita Row Level Security (RLS)
   - Crea políticas de seguridad para cada tabla
   - Define permisos públicos y de admin
   - ⏱️ Tiempo estimado: 5-10 segundos

3. **`scripts/003_seed_data.sql`**
   - Inserta datos iniciales (evento LATIDO, 3 tipos de tickets, FAQ, media)
   - ⏱️ Tiempo estimado: 2-5 segundos

4. **`scripts/004_helper_functions.sql`**
   - Crea funciones helper para incrementar contadores
   - ⏱️ Tiempo estimado: 2-3 segundos

### Paso 3: Verificar que las Tablas se Crearon

1. En el menú lateral de Supabase, ve a **Table Editor**
2. Deberías ver estas 7 tablas:
   - ✅ events
   - ✅ ticket_types
   - ✅ orders
   - ✅ attendees
   - ✅ coupons
   - ✅ media_assets
   - ✅ content_sections

### Paso 4: Crear Usuario Admin

Para acceder al panel de administración `/admin`:

1. Ve a **Authentication > Users** en Supabase Dashboard
2. Haz clic en **Add user** → **Create new user**
3. Ingresa:
   - Email: `admin@latido.com` (o el que prefieras)
   - Password: (crea una contraseña segura)
4. **IMPORTANTE**: Después de crear el usuario:
   - Haz clic en el usuario recién creado
   - Scroll hasta **User Metadata**
   - Haz clic en **Edit**
   - Agrega este JSON:
     ```json
     {
       "is_admin": true,
       "name": "Admin LATIDO"
     }
     ```
   - Guarda los cambios

### Paso 5: Verificar Funcionamiento

1. **Landing Page** (`/`):
   - Debería cargar los 3 tipos de tickets desde Supabase
   - FAQ debería mostrarse correctamente
   - No deberías ver errores en la consola

2. **Checkout** (`/checkout`):
   - Completa un pedido de prueba
   - Verifica que se cree en la tabla `orders`
   - Verifica que se cree un asistente en `attendees`

3. **Confirmación** (`/confirmacion?order=XXXX`):
   - Debería mostrar los datos de la orden
   - Estado "Pendiente" hasta que admin lo marque como pagado

4. **Admin Panel** (`/admin/login`):
   - Login con el usuario admin que creaste
   - Deberías ver el dashboard con estadísticas
   - Todas las secciones deberían funcionar

## 🔧 Solución de Problemas

### Error: "Could not find the table 'public.events'"

**Causa**: Los scripts SQL no se han ejecutado.

**Solución**: Ejecuta los scripts en el orden indicado arriba.

### Error: "No autorizado" en admin

**Causa**: El usuario no tiene el metadata `is_admin: true`.

**Solución**: Edita el usuario en Authentication > Users y agrega el metadata correcto.

### La landing page muestra datos de ejemplo

**Causa**: Fallback activado porque las tablas no existen o están vacías.

**Solución**: Ejecuta todos los scripts SQL. La página debería actualizarse automáticamente.

## 📊 Estructura de la Base de Datos

```
events (1)
├── ticket_types (N) → Un evento tiene muchos tipos de tickets
    └── orders (N) → Un ticket puede tener muchas órdenes
        └── attendees (N) → Una orden tiene asistentes

coupons (independiente)
media_assets (independiente)
content_sections (independiente - FAQ, textos dinámicos)
```

## 🔐 Seguridad (RLS)

- **Público** puede:
  - Leer eventos activos (sin ubicación exacta)
  - Leer tickets activos
  - Crear órdenes
  - Leer sus propias órdenes por email
  - Validar cupones activos

- **Admin** puede:
  - Todo lo anterior
  - Ver ubicación exacta del evento
  - CRUD completo en todas las tablas
  - Cambiar estado de órdenes
  - Gestionar check-in

- **Compradores pagados** pueden:
  - Ver ubicación exacta (después de marcar orden como "paid")

## ✅ Checklist Final

- [ ] Scripts SQL ejecutados (001, 002, 003, 004)
- [ ] 7 tablas visibles en Table Editor
- [ ] Usuario admin creado con metadata correcto
- [ ] Landing page carga tickets reales
- [ ] Checkout crea órdenes en Supabase
- [ ] Admin login funciona
- [ ] Dashboard muestra estadísticas

## 🚀 Próximos Pasos (Opcional)

1. **Integración de Pagos**: Conectar Stripe u otra pasarela
2. **Email Notifications**: Configurar Supabase Edge Functions para enviar emails
3. **Storage**: Configurar Supabase Storage para subir media real
4. **Analytics**: Integrar Vercel Analytics para métricas
