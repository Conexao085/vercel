import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/react"
import { Suspense } from "react"
import "./globals.css"

/**
 * Configuração da fonte Poppins para tipografia principal.
 */
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
})

/**
 * Metadados globais da aplicação.
 * Essenciais para SEO, compartilhamento em redes sociais e indexação.
 */
export const metadata: Metadata = {
  title: "Conexão 085 | Sua História Começa Aqui",
  description:
    "A melhor experiência de roleplay do Brasil. Entre na nossa cidade e viva histórias inesquecíveis com centenas de jogadores online.",
  generator: "Next.js & Vercel",
  keywords: [
    "roleplay",
    "RP",
    "Cidade Roleplay",
    "GTA RP",
    "FiveM",
    "comunidade",
    "jogos",
    "imersão",
  ],
  authors: [{ name: "Conexão 085", url: "https://conexao085.com" }],
  openGraph: {
    title: "Conexão 085 | Sua História Começa Aqui",
    description:
      "A melhor experiência de roleplay do Brasil. Crie sua história e viva intensamente no mundo RP.",
    type: "website",
    locale: "pt_BR",
    siteName: "Conexão 085",
    url: "https://conexao085.com",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
  },
  icons: {
    icon: "https://imgur.com/4J58Fgo.png",
  },
}

/**
 * RootLayout define a estrutura base de toda a aplicação.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${poppins.variable} ${GeistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans antialiased bg-white text-gray-900">
        <Suspense fallback={<div>Carregando...</div>}>{children}</Suspense>
        <Analytics />
      </body>
    </html>
  )
}
