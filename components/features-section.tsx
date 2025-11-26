"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  Car,
  Building2,
  Shield,
  Briefcase,
  Heart,
  Gamepad2,
  Crown,
  Zap,
  Globe,
  MessageCircle,
  Trophy,
} from "lucide-react"

const features = [
  {
    icon: Users,
    title: "Comunidade Ativa",
    description: "Mais de 5.000 jogadores registrados com uma comunidade ativa 24/7",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Car,
    title: "Sistema de Veículos",
    description: "Centenas de carros, motos e veículos especiais para personalizar",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: Building2,
    title: "Propriedades",
    description: "Compre casas, apartamentos e estabelecimentos comerciais",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Shield,
    title: "Sistema Legal",
    description: "Polícia, advogados, juízes e um sistema jurídico completo",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
  {
    icon: Briefcase,
    title: "Profissões Diversas",
    description: "Mais de 30 profissões diferentes, legais e ilegais",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: Heart,
    title: "Sistema de Saúde",
    description: "Hospitais funcionais com médicos e paramédicos reais",
    color: "text-pink-500",
    bgColor: "bg-pink-500/10",
  },
  {
    icon: Gamepad2,
    title: "Mini-Games",
    description: "Cassino, corridas, pescaria e diversos mini-jogos",
    color: "text-cyan-500",
    bgColor: "bg-cyan-500/10",
  },
  {
    icon: Crown,
    title: "Sistema VIP",
    description: "Benefícios exclusivos para membros VIP da comunidade",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  }
]

export function FeaturesSection() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="text-center mb-16">
        <Badge variant="outline" className="mb-4 text-primary border-primary/30">
          Recursos da Cidade
        </Badge>
        <h2 className="text-3xl sm:text-4xl font-black text-foreground mb-4">Por Que Escolher Nossa Cidade?</h2>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Oferecemos a experiência de roleplay mais completa e realista do Brasil, com sistemas avançados e uma
          comunidade incrível
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
        <Card
          key={index}
          className="p-6 bg-card/80 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300 hover:scale-105 group"
        >
          <div className="flex items-center gap-4 mb-3">
            <div
          className={`w-12 h-12 ${feature.bgColor} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}
            >
          <Icon className={`w-6 h-6 ${feature.color}`} />
            </div>
            <h3 className="text-lg font-semibold text-card-foreground group-hover:text-primary transition-colors">
          {feature.title}
            </h3>
          </div>
          <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
        </Card>
          )
        })}
      </div>

      {/* Stats Section */}
      <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="text-center">
          <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">30+</div>
          <div className="text-muted-foreground">Facções Disponíveis</div>
        </div>
        <div className="text-center">
          <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">100+</div>
          <div className="text-muted-foreground">Carros Exclusivos</div>
        </div>
        <div className="text-center">
          <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">100%</div>
          <div className="text-muted-foreground">Roleplay Imercivo</div>
        </div>
        <div className="text-center">
          <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">24/7</div>
          <div className="text-muted-foreground">Suporte Disponível</div>
        </div>
      </div>
      </div>
    </section>
  )
}
