"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, MessageCircle, Play } from "lucide-react"

export function CTASection() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Card className="p-8 lg:p-12 bg-card/80 backdrop-blur-sm border-border/50 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 opacity-50" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-primary/20 to-transparent rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-accent/20 to-transparent rounded-full blur-3xl" />

            <div className="relative z-10 text-center">
              <Badge className="mb-6 bg-accent text-accent-foreground">Comece Agora</Badge>

              <h2 className="text-3xl lg:text-4xl font-bold text-card-foreground mb-4 text-balance">
                Pronto Para Viver Sua Nova Vida?
              </h2>

              <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
                Entre na nossa cidade de roleplay e descubra um mundo de possibilidades infinitas. Crie sua história,
                faça amigos e viva aventuras únicas todos os dias.
              </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">

  {/* Botão ENTRAR NO SERVIDOR */}
  <a href="https://seu-link-do-servidor.com" target="_blank" rel="noopener noreferrer">
    <Button size="lg" className="px-8 py-4 text-lg font-semibold group">
      <Play className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
      Entrar no Servidor
      <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
    </Button>
  </a>

  {/* Botão DISCORD OFICIAL */}
  <a href="https://discord.gg/seu-link-aqui" target="_blank" rel="noopener noreferrer">
    <Button
      variant="outline"
      size="lg"
      className="px-8 py-4 text-lg font-semibold border-2 group bg-transparent"
    >
      <MessageCircle className="w-5 h-5 mr-2 group-hover:scale-110 transition-transform" />
      Discord Oficial
    </Button>
  </a>

</div>

              {/* Quick Info */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border/50">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">Gratuito</div>
                  <div className="text-sm text-muted-foreground">Para Sempre</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">5 Min</div>
                  <div className="text-sm text-muted-foreground">Para Começar</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary mb-1">24/7</div>
                  <div className="text-sm text-muted-foreground">Sempre Online</div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
