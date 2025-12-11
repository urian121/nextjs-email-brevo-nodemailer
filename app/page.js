'use client'

import { useState } from 'react'
import { showToast } from 'nextjs-toast-notify'

export default function Home() {
const [to, setTo] = useState('')
  const [subject, setSubject] = useState('Prueba de envío')
  const [message, setMessage] = useState('Hola, esto es una prueba de envío de correo electrónico.')
  const [loading, setLoading] = useState(false)


  // Envía el correo usando la API interna; retorna éxito/fracaso
  const sendEmail = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to, subject, html: `<p>${message}</p>`, text: message })
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error || 'Error desconocido')
      showToast.success('Correo enviado correctamente', { duration: 5000, position: 'top-right' })
    } catch (err) {
      showToast.error(`Error: ${err.message}`, { duration: 6000, position: 'top-right' })
    } finally {
      setLoading(false)
    }
  }

  return (
  <div className="container mx-auto max-w-xl px-4">
    <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-800 mb-6 mt-10 text-center">
      Enviar correos electrónicos con Next.js usando Brevo y Nodemailer
    </h1>

    <div className="bg-white p-6 space-y-5">
      <input
        className="w-4/5 mx-auto h-12 rounded-xl border border-gray-300 p-4 text-gray-700 focus:outline-none"
        type="email"
        placeholder="destinatario@correo.com"
        value={to}
        onChange={(e) => setTo(e.target.value)}
      />

      <input
        className="w-4/5 mx-auto h-12 rounded-xl border border-gray-300 p-4 text-gray-700 focus:outline-none"
        type="text"
        placeholder="Ingresa el asunto"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <textarea
        className="w-4/5 mx-auto h-32 rounded-xl border border-gray-300 p-4 text-gray-700 focus:outline-none"
        placeholder="Mensaje"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <div className="flex justify-center pt-3">
        <button
          onClick={sendEmail}
          disabled={loading}
          className="bg-gray-800 text-white px-8 py-3 rounded-xl font-semibold hover:bg-gray-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? "Enviando..." : "Enviar"}
        </button>
      </div>

    </div>
  </div>
)
}