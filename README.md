# Enviar email con Next.js, Nodemailer y Brevo

Proyecto Next.js que envía correos usando SMTP de Brevo con `nodemailer`. Incluye un formulario simple, notificaciones y una API interna (`POST /api/send-email`) que toma credenciales desde `.env.local`.
Este proyecto demuestra cómo enviar correos electrónicos desde una aplicación Next.js usando el servicio SMTP de Brevo, algo que es común en aplicaciones web modernas y que todo desarrollador debe saber implementar.

![Demo](https://raw.githubusercontent.com/urian121/imagenes-proyectos-github/refs/heads/master/nextjs-email-brevo-nodemailer.png)

## Requisitos
- Node.js 20+
- Cuenta en Brevo con remitente o dominio verificado

## Instalación y ejecución
```bash
npm install
npm run dev
```
Abre `http://localhost:3000`.

Producción:
```bash
npm run build && npm run start
```

## Variables de entorno (`.env.local`)
```bash
BREVO_SMTP_HOST=smtp-relay.brevo.com
BREVO_SMTP_PORT=587
BREVO_SMTP_USER=xxxxx@smtp-brevo.com
BREVO_SMTP_PASS=xsmtpsib-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
BREVO_FROM_EMAIL=remitente-verificado@tu-dominio.com
```
Estas variables se leen en `app/api/send-email/route.js:16-20` y se usan al crear el transporte SMTP en `app/api/send-email/route.js:22-34`.

## Obtener credenciales en Brevo
1. Verifica remitente o dominio: Settings → Senders & Domains → "Add a sender" o "Add domain". Configura SPF/DKIM si usas dominio.
2. Credenciales SMTP: Settings → SMTP & API → pestaña "SMTP".
   - `BREVO_SMTP_HOST`: normalmente `smtp-relay.brevo.com` (algunas cuentas antiguas: `smtp-relay.sendinblue.com`).
   - `BREVO_SMTP_PORT`: `587` (TLS) o `465` (SSL).
   - `BREVO_SMTP_USER`: valor "SMTP login" con formato `xxxxx@smtp-brevo.com`.
   - `BREVO_SMTP_PASS`: "SMTP key"; genera una nueva y copia el token.
3. `BREVO_FROM_EMAIL`: usa el remitente verificado (idealmente de tu dominio).

## Notas de seguridad
- No compartas claves; `.env.local` ya está ignorado por Git.
- Si tu `BREVO_SMTP_PASS` se expuso, revoca y genera una nueva clave desde Brevo.

## Detalles de implementación
- El correo se envía con HTML envuelto en `<!doctype html>` y `<html lang="es">` para marcar idioma español (`app/api/send-email/route.js:36-47`).
