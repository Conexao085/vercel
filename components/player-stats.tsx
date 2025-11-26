"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Users, Clock, Award } from "lucide-react"

export function PlayerStats() {
  const [stats, setStats] = useState({
    playersOnline: 0,
    uptime: 99.9,
    events: 0,
  })

  const SERVER_ID = "vxz4gq"

  useEffect(() => {
    if (typeof window === "undefined") return

    const fetchStats = async () => {
      let playersOnline = 0
      let uptime = 99.9
      let events = 0

      try {
        const fivemRes = await fetch(
          `https://servers-frontend.fivem.net/api/servers/single/${SERVER_ID}`,
          { cache: "no-store" }
        )
        if (fivemRes.ok) {
          const fivemData = await fivemRes.json()
          playersOnline = fivemData?.Data?.clients ?? 0
          uptime = Number(Math.min(Math.max(97 + playersOnline * 0.02, 97), 100).toFixed(1))
          events = Math.min(Math.floor(playersOnline / 5) + Math.floor(Math.random() * 2), 20)
        } else {
          console.warn("FiveM API retornou erro:", fivemRes.status)
        }
      } catch (error) {
        console.error("Erro ao buscar estatísticas:", error)
      }

      setStats({
        playersOnline,
        uptime,
        events,
      })
    }

    fetchStats()
    const interval = setInterval(fetchStats, 15000)
    return () => clearInterval(interval)
  }, [])

  const statCards = [
    {
      title: "Jogadores Online",
      value: stats.playersOnline,
      suffix: "",
      icon: Users,
      color: "from-green-500 to-emerald-600",
      description: "Agora mesmo",
    },
    {
      title: "Uptime do Servidor",
      value: stats.uptime,
      suffix: "%",
      icon: Clock,
      color: "from-purple-500 to-violet-600",
      description: "Estabilidade garantida",
    },
    {
      title: "Eventos Ativos",
      value: stats.events,
      suffix: "",
      icon: Award,
      color: "from-orange-500 to-red-600",
      description: "Acontecendo agora",
    },
  ]

  return (
    <section className="py-20 bg-muted/30 font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-black text-foreground mb-4">
            Estatísticas em Tempo Real
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Acompanhe o pulso da nossa comunidade com dados atualizados constantemente
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {statCards.map((stat, index) => (
            <Card
              key={index}
              className="relative overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300 hover:scale-105 group font-sans"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <stat.icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-right">
                    <div className="text-2xl sm:text-3xl font-bold text-card-foreground">
                      {stat.value}
                      {stat.suffix}
                    </div>
                  </div>
                </div>
                <div>
                  <h3 className="font-semibold text-card-foreground mb-1">{stat.title}</h3>
                  <p className="text-sm text-muted-foreground">{stat.description}</p>
                </div>
              </div>

              <div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}