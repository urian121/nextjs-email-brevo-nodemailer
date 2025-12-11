import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Cómo enviar correos electrónicos con Next.js usando Brevo y Nodemailer",
  description: "Aprende a enviar emails con Next.js, Brevo y Nodemailer",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`bg-gray-100 ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
