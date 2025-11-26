"use client"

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

interface RedirectClientProps {
  platform: string
}

export default function RedirectClient({ platform }: RedirectClientProps) {
  const destination = redirects[platform.toLowerCase()]

  if (destination) {
    // Redirect on client side
    if (typeof window !== "undefined") {
      window.location.href = destination
    }
    return (
      <div className="min-h-screen from-gray-900 via-black to-gray-900 flex items-center justify-center">
        <div className="text-center backdrop-blur-md rounded-2xl p-8">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#00ff41] mx-auto mb-4"></div>
          <p className="text-lg text-white font-medium"></p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen via-black to-gray-900 flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className=""></div>
        <div className=""></div>
      </div>

      <div className="text-center max-w-4xl mx-auto relative z-10">
        {/* Main glass container */}
        <div className=" rounded-3xl p-8 md:p-12 shadow-2xl">
          {/* 404 Number with glassmorphism */}
{/* 404 Number with glassmorphism, responsivo e bem posicionado */}
<div className="absolute inset-0 flex justify-center md:justify-start items-start md:items-center pointer-events-none px-4 md:px-20">

</div>

          {/* Main heading */}
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Página não encontrada</h2>

          {/* Description */}
          <p className="text-gray-300/90 mb-10 leading-relaxed max-w-md mx-auto">
            A página <span className="font-semibold text-[#00ff41]">"{platform}"</span> que você tentou acessar não
            existe.
          </p>

          {/* Available platforms with glass cards */}
          <div className="mb-10">
            <p className="text-gray-400 mb-6 text-xs uppercase tracking-widest font-medium hidden">Plataformas Disponíveis</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-2xl mx-auto hidden">
              {Object.keys(redirects).map((platformName) => (
                <Link
                  key={platformName}
                  href={`/${platformName}`}
                  className="group relative overflow-hidden backdrop-blur-md bg-white/5 border border-white/10 rounded-xl p-4 hover:bg-white/10 hover:border-[#00ff41]/30 transition-all duration-500 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                  <span className="relative text-gray-300 group-hover:text-[#00ff41] font-medium capitalize transition-all duration-300 text-sm">
                    {platformName}
                  </span>
                </Link>
              ))}
            </div>
          </div>

          {/* Action buttons with glassmorphism */}
          <div className="space-y-4 max-w-sm mx-auto">
            <Link
              href="/"
              className="group relative inline-flex items-center justify-center w-full px-8 py-4 bg-[#20B355] text-black rounded-2xl hover:bg-[#20B355]/90 transition-all duration-300 font-semibold overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              <span className="relative flex items-center">
                <svg
                  className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform duration-300"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                </svg>
                Voltar ao início
              </span>
            </Link>

          
            <button 
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center w-full px-8 py-4 backdrop-blur-md bg-white/5 border border-white/20 text-gray-300 rounded-2xl hover:bg-white/10 hover:border-white/30 hover:text-white transition-all duration-300 font-medium"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <Link href="/">Voltar à página anterior</Link>
            </button>
            

          </div>
        </div>

        {/* Status indicator with glass effect */}
        <div className="mt-8 hidden">
          <div className="inline-flex items-center space-x-3 backdrop-blur-md bg-white/5 border border-white/10 rounded-full px-6 py-3 hidden">
            <div className="relative">
              <div className="w-2 h-2 bg-[#00ff41] rounded-full"></div>
              <div className="absolute inset-0 w-2 h-2 bg-[#00ff41] rounded-full animate-ping"></div>
            </div>
            <span className="text-gray-300 text-sm font-medium ">Sistema Online</span>
          </div>
        </div>
      </div>
    </div>
  )
}
