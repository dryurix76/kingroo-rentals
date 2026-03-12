# King Roo Rentals — Guía de Integración Airbnb

---

## 🗓️ CALENDARIO: Sincronización con Airbnb (iCal)

### ¿Cómo funciona?
Airbnb **NO** tiene una API pública para reservas.
La solución oficial y gratuita es **iCal (.ics)** — un estándar universal de calendarios.

### Pasos para obtener tu URL de iCal por propiedad:

1. Entra a **airbnb.com** → tu cuenta de anfitrión
2. Ve a **"Calendario"** de cada propiedad
3. Busca **"Exportar calendario"** (abajo a la izquierda)
4. Copia la URL que termina en `.ics`

**Ejemplo:**
```
https://www.airbnb.com/calendar/ical/123456789.ics?s=AbCdEfGhIjKlMnOp
```

5. Pega esa URL en el archivo `KingRooRentals.jsx`, campo `icalUrl` de cada propiedad:

```js
// Línea ~115 aprox.
{
  id: 1,
  name: "Casa Cancún",
  icalUrl: "https://www.airbnb.com/calendar/ical/TU_ID.ics?s=TU_CLAVE",
  ...
}
```

### Backend necesario (Node.js):
Para que el calendario se sincronice en tiempo real necesitas un pequeño endpoint:

```js
// server.js (Node + Express)
const express = require('express')
const ical = require('node-ical')
const app = express()

app.get('/api/calendar/:propertyId', async (req, res) => {
  const urls = {
    1: "https://www.airbnb.com/calendar/ical/TU_ID_CASA_CANCUN.ics?s=CLAVE",
    2: "https://www.airbnb.com/calendar/ical/TU_ID_CASA_NOVA.ics?s=CLAVE",
    3: "https://www.airbnb.com/calendar/ical/TU_ID_PENTHOUSE.ics?s=CLAVE",
  }
  const url = urls[req.params.propertyId]
  const events = await ical.fromURL(url)
  const blocked = Object.values(events)
    .filter(e => e.type === 'VEVENT')
    .map(e => ({ start: e.start, end: e.end }))
  res.json(blocked)
})

app.listen(3001)
```

**Dependencia:** `npm install node-ical express`

### ¿Con qué frecuencia se actualiza?
- Airbnb actualiza su iCal cada **~15-30 minutos**
- Puedes hacer fetch desde tu frontend cada 30 min con `setInterval`
- O usar un servicio como **Smoobu**, **Lodgify** o **Hostfully** para sincronización en tiempo real

---

## ⭐ RESEÑAS: Obtener reviews de Airbnb

### La realidad de la API de Airbnb:
Airbnb **cerró su API pública en 2017**.
Hoy solo tienen una API privada para **"Software Partners" certificados** (proceso de aplicación largo y no garantizado para pequeños hosts).

### Opciones reales para ti:

#### Opción 1 — Manual (lo que ya tienes) ✅
Copiar tus mejores reseñas manualmente al archivo `KingRooRentals.jsx`.
**Ventaja:** Simple, 100% funcional, tú controlas qué aparece.
**Actualización:** Cada vez que quieras agregar nuevas reseñas, editas el archivo.

#### Opción 2 — Widget embed de Airbnb ✅
Airbnb permite embeber tu perfil/listing con el botón oficial:
```html
<!-- En tu JSX, para cada propiedad -->
<a href="https://www.airbnb.com/rooms/TU_ID" target="_blank">
  Ver todas las reseñas en Airbnb →
</a>
```

#### Opción 3 — Servicio de terceros (avanzado) 🔧
Servicios como **ReviewPro**, **TrustYou** o **Revyoos** agregan reseñas de múltiples plataformas (Airbnb, Booking, Google).
- Costo: ~$30-50 USD/mes
- Se integran con un `<script>` embed en tu página

#### Opción 4 — Aplicar al Airbnb API Partner Program
- URL: https://www.airbnb.com/partner
- Requiere: empresa con NDA, volumen mínimo de listados
- Proceso: 2-4 semanas
- Si calificas, obtienes acceso a reseñas via API oficial

---

## 📁 ARCHIVOS PARA SUBIR AL SERVIDOR

### Estructura de archivos:
```
kingroo-rentals/
├── index.html              ← Punto de entrada HTML
├── package.json            ← Dependencias Node
├── vite.config.js          ← Configuración del bundler
├── src/
│   ├── main.jsx            ← Entry point React
│   └── KingRooRentals.jsx  ← Componente principal (toda la app)
├── public/
│   └── logo.svg            ← Logo King Roo (copia el archivo)
└── LEEME.md                ← Esta guía
```

### Para correr localmente:
```bash
npm install
npm run dev
# Abre: http://localhost:5173
```

### Para subir a producción (build):
```bash
npm run build
# Genera carpeta /dist — sube ESA carpeta a tu servidor
```

### Opciones de hosting recomendadas:
| Opción | Costo | Facilidad | Recomendado |
|--------|-------|-----------|-------------|
| **Vercel** | Gratis | ⭐⭐⭐⭐⭐ | ✅ Mejor opción |
| **Netlify** | Gratis | ⭐⭐⭐⭐⭐ | ✅ Muy fácil |
| **Hostinger** | ~$3/mes | ⭐⭐⭐⭐ | Para México |
| **cPanel** | Variable | ⭐⭐⭐ | Si ya tienes hosting |

### Deploy en Vercel (recomendado, 5 minutos):
1. Crea cuenta en vercel.com
2. Importa desde GitHub o arrastra la carpeta
3. Vercel detecta automáticamente que es Vite+React
4. Click "Deploy" → listo con HTTPS incluido

---

## 🔮 PRÓXIMAS INTEGRACIONES

### Base de datos (cuando crezcas):
- **Supabase** (gratis, PostgreSQL) — para guardar reservas reales
- **Firebase** (Google) — para notificaciones en tiempo real
- **MongoDB Atlas** — si prefieres NoSQL

### Pagos online automáticos:
- **Stripe** — tarjetas de crédito/débito internacionales
- **OpenPay** — para México (SPEI, tarjetas, OXXO)
- **Conekta** — otra opción mexicana

### Notificaciones:
- **Twilio** — SMS/WhatsApp automatizados al confirmar reserva
- **SendGrid** — emails de confirmación

---

*King Roo Rentals · Cancún, México · Desarrollado con 🤍*
