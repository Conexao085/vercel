"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, X, Users, Gamepad2 } from "lucide-react"

const DiscordIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
)

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [playersOnline, setPlayersOnline] = useState<number | null>(null)

  // Fetch real-time player count from FiveM server
  useEffect(() => {
    const fetchPlayerCount = async () => {
      try {
        const res = await fetch(
          "https://servers-frontend.fivem.net/api/servers/single/vxz4gq"
        )
        const data = await res.json()
        setPlayersOnline(data.Data?.clients || 0)
      } catch (error) {
        console.error("Erro ao buscar players online:", error)
        setPlayersOnline(0)
      }
    }

    fetchPlayerCount()
    const interval = setInterval(fetchPlayerCount, 15000) // Atualiza a cada 15s
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navItems = [
    { name: "Início", href: "/" },
    { name: "Blog", href: "/blog" },
    { name: "Comunidade", href: "/comunidade" },
    { name: "Regras", href: "/regras" },
    { name: "Nossa Loja", href: "https://seu-link-aqui.com" },
  ]

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled ? "glass-header shadow-2xl shadow-black/20" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 lg:h-20">
          <Link href="/" className="flex items-center space-x-4 group">
            <img
              src="https://imgur.com/Rud44m0.png"
              alt="Cidade RP Logo"
              className="h-30 w-auto group-hover:scale-105 transition-transform duration-300"
            />
          </Link>

          <nav className="hidden lg:flex items-center space-x-10">
            {navItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-foreground/90 hover:text-primary transition-all duration-300 font-medium text-lg relative group py-2 px-4 rounded-2xl hover:bg-white/5"
              >
                {item.name}
                <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-1 bg-gradient-to-r from-primary to-green-400 rounded-full transition-all duration-300 group-hover:w-8"></span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center space-x-6">
            <div className="hidden sm:flex items-center space-x-3 glass-card px-6 py-2 rounded-2xl animate-apple-glow">
              <div className="relative">
                <Users className="w-5 h-5 text-primary" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-apple-pulse"></div>
              </div>
              <div className="text-sm">
                {playersOnline !== null ? (
                  <span className="font-bold text-primary text-lg">{playersOnline}</span>
                ) : (
                  <span className="font-bold text-primary text-lg animate-pulse">...</span>
                )}
                <span className="text-muted-foreground ml-2 font-medium">online</span>
              </div>
            </div>

            <Button className="hidden sm:inline-flex btn-discord rounded-full font-semibold px-7 py-5 text-lg focus-apple">
              <DiscordIcon />
              <span className="ml-3">Entrar no Discord</span>
            </Button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-3 rounded-2xl glass-card hover:bg-white/10 transition-all duration-300 focus-apple"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6 text-foreground" /> : <Menu className="w-6 h-6 text-foreground" />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 glass-header border-t border-white/10 shadow-2xl shadow-black/30 animate-fade-in-up">
            <div className="px-6 py-8 space-y-6">
              <div className="flex items-center justify-center space-x-4 glass-card px-6 py-4 rounded-2xl mb-6 animate-apple-glow">
                <div className="relative">
                  <Users className="w-6 h-6 text-primary" />
                  <div className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full animate-apple-pulse"></div>
                </div>
                <div>
                  {playersOnline !== null ? (
                    <span className="font-bold text-primary text-xl">{playersOnline}</span>
                  ) : (
                    <span className="font-bold text-primary text-xl animate-pulse">0</span>
                  )}
                  <span className="text-muted-foreground ml-3 font-medium">jogadores online</span>
                </div>
              </div>

              <nav className="space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block text-foreground/90 hover:text-primary transition-all duration-300 font-medium text-lg py-4 px-6 rounded-2xl hover:bg-white/5 focus-apple"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              <Button className="w-full btn-discord font-semibold py-4 text-lg mt-8 focus-apple">
                <DiscordIcon />
                <span className="ml-3">Entrar no Discord</span>
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
