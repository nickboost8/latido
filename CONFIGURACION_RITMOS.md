# Configuración de RITMOS DEL CORAZÓN

Este documento te guía paso a paso para activar completamente el sitio de RITMOS DEL CORAZÓN después de hacer merge de la rama `feature/ritmos-del-corazon`.

## ✅ Completado (Ya en código)

- [x] Cambio de branding de LATIDO a RITMOS DEL CORAZÓN
- [x] Actualización de todas las secciones del frontend
- [x] Sistema de cupos unificados (12 personas totales)
- [x] Sistema de transporte configurable
- [x] Cambio de moneda de CRC a COP
- [x] API de upload de media a Supabase Storage
- [x] Servicios de gestión de media

## 📋 Pasos de Configuración Manual

### 1. Ejecutar Script de Actualización de Base de Datos

**Ubicación del script:** `scripts/005_update_ritmos_corazon.sql`

**Pasos:**

1. Ve a tu proyecto en [Supabase Dashboard](https://supabase.com/dashboard)
2. Abre el **SQL Editor** (ícono `</>` en el menú lateral)
3. Haz clic en **"New query"**
4. Copia y pega el contenido completo de `scripts/005_update_ritmos_corazon.sql`
5. Haz clic en **"Run"**
6. Verifica que aparezca el mensaje de éxito

**Lo que hace este script:**
- Actualiza el evento con información de RITMOS DEL CORAZÓN
- Cambia fecha a 3 de enero 2026
- Cambia horario a 9:00-18:00
- Establece capacidad en 12 personas
- Crea los dos nuevos tickets: "Iniciación al Silencio" ($600.000) y "Doma Consciente" ($700.000)
- Actualiza contenido de Hero, Narrative y FAQ
- Configura media assets con placeholders

### 2. Configurar Supabase Storage (Para subir imágenes/videos)

**Crear el bucket:**

1. En Supabase Dashboard, ve a **Storage** en el menú lateral
2. Haz clic en **"Create a new bucket"**
3. Configura:
   - **Name:** `event-media`
   - **Public bucket:** ✅ Activado (importante)
   - **File size limit:** 50 MB (o más si necesitas videos grandes)
   - **Allowed MIME types:** Deja en blanco (permite todos) o especifica:
     - `image/jpeg`
     - `image/png`
     - `image/webp`
     - `video/mp4`
     - `audio/mpeg`
4. Haz clic en **"Create bucket"**

**Configurar políticas de acceso:**

1. Con el bucket `event-media` seleccionado, haz clic en **"Policies"**
2. Crea estas políticas:

**Política 1: Lectura pública**
```sql
CREATE POLICY "Public read access"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'event-media');
```

**Política 2: Admins pueden subir**
```sql
CREATE POLICY "Admins can upload"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (
  bucket_id = 'event-media'
  AND (auth.jwt()->>'is_admin')::boolean = true
);
```

**Política 3: Admins pueden actualizar**
```sql
CREATE POLICY "Admins can update"
ON storage.objects FOR UPDATE
TO authenticated
USING (
  bucket_id = 'event-media'
  AND (auth.jwt()->>'is_admin')::boolean = true
);
```

**Política 4: Admins pueden eliminar**
```sql
CREATE POLICY "Admins can delete"
ON storage.objects FOR DELETE
TO authenticated
USING (
  bucket_id = 'event-media'
  AND (auth.jwt()->>'is_admin')::boolean = true
);
```

### 3. Subir Media Assets desde el Panel Admin

**Acceder al panel:**

1. Inicia el servidor de desarrollo: `npm run dev`
2. Ve a `http://localhost:3000/admin/login`
3. Inicia sesión con tu usuario admin

**Subir assets:**

1. En el panel admin, ve a **"Media"**
2. Sube los siguientes assets con sus respectivas **keys**:

| Key | Tipo | Descripción | Asset que tienes |
|-----|------|-------------|------------------|
| `hero_video` | video | Video principal del hero | Tu video de caballos |
| `hero_image` | image | Imagen de respaldo del hero | Tu imagen de caballos en potrero |
| `gallery_1` | image | Galería imagen 1 | Contacto con caballos |
| `gallery_2` | image | Galería imagen 2 | Silencio en el potrero |
| `gallery_3` | image | Galería imagen 3 | Doma racional |
| `gallery_4` | image | Galería imagen 4 | Experiencia descalza |
| `ambient_audio` | audio | Música de fondo (opcional) | Tu audio ambiente |

**Importante:** La **key** es lo que conecta el código con el asset. Asegúrate de usar exactamente las keys listadas arriba.

### 4. Verificar Configuración de Usuario Admin

Tu usuario admin ya debe estar configurado, pero verifica:

1. En Supabase Dashboard, ve a **Authentication > Users**
2. Encuentra tu usuario
3. Haz clic en los tres puntos (**...**) y selecciona **"Edit user"**
4. En **User Metadata**, asegúrate que tenga:
```json
{
  "is_admin": true,
  "name": "Admin LATIDO"
}
```
5. Guarda si hiciste cambios

### 5. Probar el Sitio

**Verificaciones en el frontend público:**

1. Ve a `http://localhost:3000`
2. Verifica:
   - [ ] Hero muestra "Ritmos del Corazón"
   - [ ] Video/imagen de hero carga correctamente
   - [ ] Narrative muestra nueva filosofía de doma racional
   - [ ] Experience muestra 4 pilares: Silencio, Contacto, Respeto, Lenguaje
   - [ ] Timeline muestra horario 9:00-18:00 con 7 momentos
   - [ ] Tickets muestran "Iniciación al Silencio" ($600.000) y "Doma Consciente" ($700.000)
   - [ ] Indicador de cupos muestra "12 de 12 cupos disponibles"
   - [ ] Gallery carga las 4 imágenes desde Supabase
   - [ ] FAQ tiene 8 preguntas relevantes al nuevo concepto

**Verificaciones de compra:**

1. Intenta comprar un ticket de "Iniciación al Silencio"
2. Verifica que el checkout muestre:
   - [ ] Precio correcto: $600.000 COP
   - [ ] **NO** debe aparecer toggle de transporte (ambos precios son iguales)
   - [ ] Formulario de compra funciona
3. Completa la compra de prueba
4. Verifica la página de confirmación:
   - [ ] QR code se genera
   - [ ] Precio muestra en COP
   - [ ] Kit de bienvenida relevante a RITMOS DEL CORAZÓN

**Verificaciones de cupos unificados:**

1. En el panel admin, ve a **Dashboard**
2. Debe mostrar: "12 cupos totales"
3. Si simulas ventas (via SQL o compras), verifica:
   - [ ] Contador de cupos disponibles disminuye globalmente
   - [ ] Al llegar a 12 vendidos totales, no permite más compras
   - [ ] Mensaje de error: "Evento agotado. No quedan cupos disponibles."

**Verificaciones del panel admin:**

1. Ve a `http://localhost:3000/admin`
2. Verifica:
   - [ ] Dashboard muestra KPIs del nuevo evento
   - [ ] Evento muestra "Ritmos del Corazón" con 12 cupos
   - [ ] Tickets muestran los dos nuevos tipos
   - [ ] Media muestra los assets subidos con URLs de Supabase
   - [ ] Puedes subir nuevos assets desde la UI

## 🎨 Próximos Pasos Opcionales

### Activar Transporte (Cuando sea necesario)

Si en el futuro quieres ofrecer opción de transporte:

1. Ve a **Admin > Tickets**
2. Edita el ticket que quieras
3. Cambia `price_with_transport` a un valor mayor (ej: 650.000 para Iniciación)
4. Guarda
5. El toggle de transporte aparecerá automáticamente en el frontend

### Personalizar Media

Puedes cambiar las imágenes/videos en cualquier momento:

1. Ve a **Admin > Media**
2. Busca el asset por su **key** (ej: `hero_video`)
3. Sube un nuevo archivo con la misma key
4. El sistema reemplazará la URL automáticamente

### Modificar Contenido Dinámico

Contenido que puedes editar desde el panel admin sin tocar código:

- **Hero**: Título, subtítulo, CTA (en Admin > Contenido)
- **Narrative**: Descripción y quote (en Admin > Contenido)
- **FAQ**: Preguntas y respuestas (en Admin > Contenido)
- **Evento**: Fecha, horarios, ubicación, reglas (en Admin > Evento)
- **Tickets**: Precios, descripciones, features (en Admin > Tickets)

## 🐛 Solución de Problemas

**Error: "Could not find the bucket 'event-media'"**
- **Causa**: No creaste el bucket en Supabase Storage
- **Solución**: Sigue el paso 2 de este documento

**Las imágenes no cargan (404)**
- **Causa**: No subiste los assets o usaste keys incorrectas
- **Solución**: Ve a Admin > Media y sube los assets con las keys exactas listadas en paso 3

**No puedo subir archivos desde el admin**
- **Causa**: Políticas de Storage no configuradas o usuario no es admin
- **Solución**: Verifica paso 2 (políticas) y paso 4 (usuario admin)

**El contador de cupos no funciona**
- **Causa**: Script SQL no ejecutado
- **Solución**: Ejecuta `scripts/005_update_ritmos_corazon.sql` en Supabase SQL Editor

**Sigue mostrando datos de LATIDO**
- **Causa**: Script SQL no ejecutado o cache del navegador
- **Solución**: Ejecuta el script y luego hard refresh (Ctrl+Shift+R)

## 📞 Resumen de Cambios Técnicos

Para referencia del desarrollador:

| Aspecto | Antes (LATIDO) | Después (RITMOS) |
|---------|----------------|------------------|
| **Evento** | LATIDO | Ritmos del Corazón |
| **Capacidad** | 300 (por ticket) | 12 (unificados) |
| **Tickets** | Explorador/Pionero/Visionario | Iniciación/Doma Consciente |
| **Precios** | ₡45K-120K CRC | $600K-700K COP |
| **Horario** | 11:00-20:00 | 9:00-18:00 |
| **Transporte** | Opcional con precio extra | Configurable (inicial: sin opción) |
| **Media** | Hardcoded `/public` | Supabase Storage dinámico |
| **Cupos** | Por ticket | Global (suma de todos) |

---

**🎉 Una vez completados todos los pasos, tu sitio estará 100% funcional con RITMOS DEL CORAZÓN.**
