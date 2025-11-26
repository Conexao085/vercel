"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Twitter, Instagram, Youtube, MessageCircle, Mail, Users, Crown, Zap } from "lucide-react"
import { useState, useEffect } from "react"

export function Footer() {
  const SERVER_ID = "vxz4gq"
  const [playersOnline, setPlayersOnline] = useState(0)
  const [maxPlayers, setMaxPlayers] = useState(2048)
  const [serverStatus, setServerStatus] = useState("Offline")

  // Fetch real-time server stats
  useEffect(() => {
    const fetchServerStats = async () => {
      try {
        const res = await fetch(`https://servers-frontend.fivem.net/api/servers/single/${SERVER_ID}`)
        const data = await res.json()
        const online = data.Data?.clients || 0
        const max = data.Data?.vars?.sv_maxClients || 2048
        const status = data.Data?.vars ? "Online" : "Offline"

        setPlayersOnline(online)
        setMaxPlayers(max)
        setServerStatus(status)
      } catch (err) {
        console.error("Erro ao buscar stats do servidor:", err)
        setPlayersOnline(0)
        setServerStatus("Offline")
      }
    }

    fetchServerStats()
    const interval = setInterval(fetchServerStats, 15000) // Atualiza a cada 15s
    return () => clearInterval(interval)
  }, [])

  return (
    <footer className="bg-gradient-to-b from-background to-muted/30 border-t border-border/50">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <div>
         <img
  src="https://imgur.com/Rud44m0.png"
  alt="logotipo"
  className="max-w-[120px] h-auto object-contain"
/>
              </div>
            </div>

            <p className="text-muted-foreground mb-6 leading-relaxed">
              A mais completa experiência de roleplay do Brasil. Entre em nossa cidade e viva histórias únicas com
              centenas de outros jogadores.
            </p>

            {/* Social Links */}
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-primary/10 hover:text-primary">
                <MessageCircle className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-primary/10 hover:text-primary">
                <Youtube className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-primary/10 hover:text-primary">
                <Instagram className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="w-10 h-10 p-0 hover:bg-primary/10 hover:text-primary">
                <Twitter className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-6">Links Rápidos</h4>
            <ul className="space-y-3">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Início</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">Blog & Notícias</Link></li>
              <li><Link href="/regras" className="text-muted-foreground hover:text-primary transition-colors">Regras da Cidade</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-6">Comunidade</h4>
            <ul className="space-y-3">
              <li><Link href="/discord" className="text-muted-foreground hover:text-primary transition-colors">Discord Oficial</Link></li>
              <li><Link href="/forum" className="text-muted-foreground hover:text-primary transition-colors">Fórum</Link></li>
              <li><Link href="/galeria" className="text-muted-foreground hover:text-primary transition-colors">Galeria de Fotos</Link></li>
              <li><Link href="/ranking" className="text-muted-foreground hover:text-primary transition-colors">Ranking de Players</Link></li>
              <li><Link href="/staff" className="text-muted-foreground hover:text-primary transition-colors">Nossa Equipe</Link></li>
              <li><Link href="/parceiros" className="text-muted-foreground hover:text-primary transition-colors">Parceiros</Link></li>
            </ul>
          </div>

          {/* Contact & Stats */}
          <div>
            <h4 className="text-lg font-semibold text-foreground mb-6">Contato & Status</h4>

            {/* Server Stats */}
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 p-3 bg-card/50 rounded-lg border border-border/30">
                <div className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-green-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Players Online</p>
                  <p className="text-lg font-bold text-green-500">{playersOnline}/{maxPlayers}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 bg-card/50 rounded-lg border border-border/30">
                <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <Zap className="w-4 h-4 text-blue-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Status do Servidor</p>
                  <p className="text-sm font-semibold text-blue-500">{serverStatus}</p>
                </div>
              </div>
            </div>

            {/* Contact Info */}
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>contato@conexao085.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <MessageCircle className="w-4 h-4" />
                <span>Discord: /roleplaycity</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="border-t border-border/50 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div>
              <h4 className="text-lg font-semibold text-foreground mb-2">Fique por dentro das novidades</h4>
              <p className="text-muted-foreground">
                Receba atualizações sobre eventos, novidades e promoções exclusivas
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-border/50 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <p>&copy; 2024 RolePlay City. Todos os direitos reservados.</p>
              <span className="hidden md:inline">•</span>
              <Link href="/privacidade" className="hover:text-primary transition-colors">
                Política de Privacidade
              </Link>
              <span className="hidden md:inline">•</span>
              <Link href="/termos" className="hover:text-primary transition-colors">
                Termos de Uso
              </Link>
            </div>

            <div className="flex items-center space-x-2">
              <Badge variant="outline" className="text-xs">
                Versão 2.1.4
              </Badge>
              <Badge
                variant="outline"
                className={`text-xs border ${serverStatus === "Online" ? "bg-green-500/10 text-green-500 border-green-500/30" : "bg-red-500/10 text-red-500 border-red-500/30"}`}
              >
                {serverStatus}
              </Badge>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
