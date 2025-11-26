"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

const DiscordIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
)

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const slides = [
    {
      title: "ENTRE NA MELHOR CIDADE DO BRASIL!",
      description:
        "Descubra uma experiência imersiva e profissional, onde cada decisão constrói sua trajetória. Conquiste seu espaço, evolua sua carreira e faça parte da elite em nossa cidade virtual.",
      cta: "Jogue Agora",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 6000)
    return () => clearInterval(timer)
  }, [slides.length])

  return (
    <section className="relative min-h-screen flex items-center justify-center text-white overflow-hidden">
<div className="absolute inset-0 w-full h-full z-0">
        <video
          className="w-full h-full object-cover"
          src="/Jason_Duval_Video_Clip.mp4"
          autoPlay
          muted
          playsInline
        />
        {/* Overlay escuro e moderno */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/95 via-black/80 to-black/90 pointer-events-none" />
        {/* Overlay extra para efeito de vidro */}
        <div className="absolute inset-0 backdrop-blur-sm bg-black/30 pointer-events-none" />
      </div>

      {/* Conteúdo centralizado */}
      <div className="relative z-20 container mx-auto px-6 lg:px-12 flex flex-col items-center justify-center text-center space-y-10">
        <div className="inline-flex items-center gap-3 glass-card px-6 py-3 animate-fade-in-up backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl shadow-lg mx-auto">
          <div className="w-3 h-3 bg-primary rounded-full animate-apple-pulse shadow-lg shadow-primary/50" />
          <span className="text-sm sm:text-base font-semibold text-primary tracking-wide uppercase">
            CONEXÃO085 &mdash; Sua jornada começa aqui
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight animate-fade-in-up text-balance mx-auto max-w-3xl">
          {slides[currentSlide].title}
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl leading-relaxed animate-fade-in-up mx-auto text-white opacity-60">
          {slides[currentSlide].description}
        </p>

       <div className="flex flex-col sm:flex-row items-center justify-center gap-7 animate-fade-in-up mx-auto">

  {/* Botão JOGAR */}
  <a href="https://seu-link-aqui.com" target="_blank" rel="noopener noreferrer">
    <Button
      size="lg"
      className="btn-gaming font-bold px-12 py-6 text-[1.35rem] focus-apple group shadow-lg hover:shadow-2xl transition-all rounded-full bg-gradient-to-r from-primary to-primary/80 text-white border-2 border-primary/60"
      style={{
        letterSpacing: "0.04em",
        boxShadow: "0 8px 32px 0 rgba(0,0,0,0.25)",
      }}
    >
      {slides[currentSlide].cta}
      <ArrowRight className="ml-3 w-7 h-7 group-hover:translate-x-2 transition-transform" />
    </Button>
  </a>

  {/* Botão DISCORD */}
  <a href="https://discord.gg/seu-link-aqui" target="_blank" rel="noopener noreferrer">
    <Button
      size="lg"
      className="btn-discord font-bold px-12 py-6 text-[1.35rem] focus-apple group shadow-lg hover:shadow-2xl transition-all rounded-full bg-white/10 border-2 border-white/30 text-white hover:bg-white/15"
      style={{
        letterSpacing: "0.04em",
        boxShadow: "0 8px 32px 0 rgba(0,0,0,0.25)",
      }}
    >
      <DiscordIcon />
      <span className="ml-3">Entrar no Discord</span>
    </Button>
  </a>

</div>
      </div>
    </section>
  )
}
