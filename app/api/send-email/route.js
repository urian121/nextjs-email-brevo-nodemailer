import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

export async function POST(request) {
  try {
    const body = await request.json()
    const to = String(body?.to || '').trim()
    const subject = String(body?.subject || '').trim()
    const html = typeof body?.html === 'string' ? body.html : undefined
    const text = typeof body?.text === 'string' ? body.text : undefined

    if (!to || !subject || (!html && !text)) {
      return NextResponse.json({ error: 'Parámetros inválidos' }, { status: 400 })
    }

    const { BREVO_SMTP_HOST, BREVO_SMTP_PORT, BREVO_SMTP_USER, BREVO_SMTP_PASS, BREVO_FROM_EMAIL } = process.env

    if (!BREVO_SMTP_USER || !BREVO_SMTP_PASS || !BREVO_FROM_EMAIL) {
      return NextResponse.json({ error: 'Configuración SMTP incompleta' }, { status: 500 })
    }

    const transporter = nodemailer.createTransport({
      host: BREVO_SMTP_HOST || 'smtp-relay.sendinblue.com',
      port: Number(BREVO_SMTP_PORT || 587),
      secure: false,
      auth: {
        user: BREVO_SMTP_USER,
        pass: BREVO_SMTP_PASS
      },
      tls: {
        servername: 'smtp-relay.sendinblue.com',
        rejectUnauthorized: true
      }
    })

    const info = await transporter.sendMail({
      from: BREVO_FROM_EMAIL,
      to,
      subject,
      text,
      html
    })

    return NextResponse.json({ success: true, messageId: info.messageId })
  } catch (error) {
    return NextResponse.json(
      { error: error?.message || 'Error al enviar el correo' },
      { status: 500 }
    )
  }
}
