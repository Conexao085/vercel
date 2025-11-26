// app/[platform]/redirectClient.tsx
"use client"

import { redirect } from "next/navigation"
import Link from "next/link"

interface PlatformRedirects {
  [key: string]: string
}

const redirects: PlatformRedirects = {
  instagram: "https://www.instagram.com/seuusuario",
  facebook: "https://www.facebook.com/seuusuario",
  x: "https://twitter.com/seuusuario",
  discord: "https://discord.gg/seulink",
  youtube: "https://www.youtube.com/c/seucanal",
  tiktok: "https://www.tiktok.com/@seuusuario",
  whatsapp: "https://wa.me/seunumerodetelefone",
}

interface PageProps {
  params: { platform: string }
}

export default function RedirectClientPage({ params }: PageProps) {
  const { platform } = params
  const destination = redirects[platform.toLowerCase()]

  if (!destination) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md mx-auto">
          <div className="mb-8">
            <h1 className="text-9xl font-bold text-gray-200 animate-pulse">404</h1>
          </div>

          <h2 className="text-3xl font-bold text-gray-800 mb-4">Oops! Página não encontrada</h2>

          <p className="text-gray-600 mb-8 leading-relaxed">
            A plataforma <span className="font-semibold text-gray-800">"{platform}"</span> que você tentou acessar não
            existe ou foi removida.
          </p>

          <div className="mb-8">
            <p className="text-sm text-gray-500 mb-4">Plataformas disponíveis:</p>
            <div className="flex flex-wrap gap-2 justify-center">
              {Object.keys(redirects).map((platformName) => (
                <Link
                  key={platformName}
                  href={`/${platformName}`}
                  className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm hover:bg-blue-200 transition-colors duration-200"
                >
                  {platformName}
                </Link>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <Link
              href="/"
              className="inline-block w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200 font-medium"
            >
              🏠 Voltar ao início
            </Link>

            <button
              onClick={() => window.history.back()}
              className="inline-block w-full px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200 font-medium"
            >
              ← Voltar à página anterior
            </button>
          </div>

          <div className="mt-8 text-4xl animate-bounce">🤔</div>
        </div>
      </div>
    )
  }

  redirect(destination)
}
