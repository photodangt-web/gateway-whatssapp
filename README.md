# Gateway WhatsApp

Sistema puente (**gateway**) entre **WhatsApp** y un **sistema de gestión para empresas de cable e internet**.

Permite que el sistema administrativo del proveedor (facturación, cobros, soporte técnico, altas y suspensiones de servicio) envíe notificaciones automáticas a sus clientes por WhatsApp, sin que ese sistema tenga que conocer los detalles de la API de mensajería.

## ¿Cómo funciona?

```
┌──────────────────────────┐     POST /api-envio      ┌────────────────────┐     API WhatsApp     ┌──────────┐
│ Sistema de cable/internet │ ───────────────────────▶ │  Gateway WhatsApp  │ ──────────────────▶ │ Cliente  │
│ (facturación, soporte…)   │  { codigo, destinatario } │  (plantillas + DB) │  texto / imagen /   │ WhatsApp │
└──────────────────────────┘                           └────────────────────┘  video              └──────────┘
```

1. Desde el panel web del gateway se crean **plantillas de mensaje** (por ejemplo: *recordatorio de pago*, *aviso de corte*, *bienvenida*, *mantenimiento programado*). Cada plantilla recibe un **código único** (`GM-XXXX`).
2. Cada plantilla define el tipo de envío (**texto**, **imagen** o **video**), el contenido y la instancia/token de WhatsApp a usar.
3. El sistema de cable e internet solo llama al endpoint `/api-envio` con el código de la plantilla y el número del cliente.
4. El gateway busca la plantilla en MongoDB y entrega el mensaje por WhatsApp (actualmente mediante UltraMsg).

## Casos de uso típicos

- Recordatorios de pago y avisos de factura vencida.
- Notificación de suspensión o reconexión del servicio.
- Avisos de mantenimiento o fallas en la red por zona.
- Mensajes de bienvenida a nuevos suscriptores.
- Promociones de planes de internet / paquetes de cable con imagen o video.

## Tecnologías

- Node.js + Express
- MongoDB + Mongoose
- Handlebars (panel de administración)
- Multer (subida de imágenes y videos)
- API de WhatsApp: [UltraMsg](https://ultramsg.com)

## Instalación

```bash
git clone https://github.com/<usuario>/gateway-whatssapp.git
cd gateway-whatssapp
npm install
cp .env.example .env   # y completar los valores
npm start
```

El panel queda disponible en `http://localhost:<PORT>`.

### Variables de entorno

| Variable | Descripción |
|---|---|
| `PORT` | Puerto del servidor |
| `URL_APP` | URL local de la aplicación |
| `APP_URL_PROD` | URL pública; se usa para que WhatsApp descargue los videos subidos |
| `MONGO_HOST` / `MONGO_PORT` | Servidor de MongoDB |
| `MONGO_USERNAME` / `MONGO_PASSWORD` | Credenciales de MongoDB |
| `MONGO_DB` | Base de datos |

## API

### `POST /api-envio`

Envía el mensaje de una plantilla a un número de WhatsApp.

```json
{
  "codigo": "GM-12ABCD34",
  "destinatario": "50212345678"
}
```

Ejemplo:

```bash
curl -X POST http://localhost:3331/api-envio \
  -H "Content-Type: application/json" \
  -d '{"codigo":"GM-12ABCD34","destinatario":"50212345678"}'
```

## Panel de administración

| Ruta | Función |
|---|---|
| `GET /` | Lista de plantillas/conexiones |
| `GET /crear` | Crear nueva plantilla |
| `GET /tasks/:id/edit` | Editar plantilla |
| `GET /tasks/:id/toggleDone` | Activar / desactivar |
| `GET /tasks/:id/delete` | Eliminar |

## Estructura

```
src/
├── controllers/   Lógica de alta, edición y subida de archivos
├── models/        Esquema de plantillas (MongoDB)
├── routes/        Rutas del panel
├── views/         Vistas Handlebars
├── public/        CSS, JS y recursos del panel
├── uploads/       Imágenes y videos subidos (no se versionan)
└── index.js       Servidor y endpoint /api-envio
```

## Licencia

MIT
