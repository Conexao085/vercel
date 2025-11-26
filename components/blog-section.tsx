"use client"

import Link from "next/link"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Calendar, Clock, ArrowRight } from "lucide-react"
import React from "react"

// Tipagem do post
interface BlogPost {
  id: string
  title: string
  excerpt: string
  content: string
  image: string
  author: {
    name: string
    avatar: string
    role: string
  }
  publishedAt: string
  readTime: string
  category: string
  featured: boolean
}

// Dados iniciais (você pode colocar um avatar fixo se quiser)
const blogPosts: BlogPost[] = [
  {
    id: "nova-atualizacao-economia",
    title: "Nova Atualização: Sistema de Economia Revolucionário",
    excerpt:
      "Descubra as mudanças que vão transformar completamente a experiência econômica na nossa cidade. Novos negócios, investimentos e oportunidades te aguardam.",
    content: `...`,
    image: "/diverse-group-of-professionals-in-modern-city-sett.jpg",
    author: {
      name: "Mathx",
      avatar: "", // ex: "/avatars/mathx.png"
      role: "CEO & Founder",
    },
    publishedAt: "2024-01-15",
    readTime: "5 min",
    category: "Atualizações",
    featured: true,
  },
  {
    id: "guia-novos-jogadores",
    title: "Guia Completo: Todas as Profissões Disponíveis",
    excerpt:
      "Um guia detalhado sobre todas as carreiras que você pode seguir na cidade.",
    content: `...`,
    image: "/diverse-professionals-working-in-modern-office-spa.jpg",
    author: {
      name: "Mathx",
      avatar: "",
      role: "CEO & Founder",
    },
    publishedAt: "2024-01-12",
    readTime: "8 min",
    category: "Guias",
    featured: false,
  },
  {
    id: "evento-festival-verao",
    title: "Eventos Especiais de Janeiro 2024",
    excerpt:
      "Confira todos os eventos especiais que preparamos para este mês.",
    content: `...`,
    image: "/vibrant-city-festival-with-lights-and-crowds.jpg",
    author: {
      name: "Mathx",
      avatar: "",
      role: "CEO & Founder",
    },
    publishedAt: "2024-01-10",
    readTime: "6 min",
    category: "Eventos",
    featured: false,
  },
]

export function BlogSection() {
  const posts = blogPosts

  const featuredPost = posts.find((post) => post.featured)
  const regularPosts = posts.filter((post) => !post.featured)

  return (
    <section className="py-20 bg-background font-sans">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 text-primary border-primary/30">
            Blog & Notícias
          </Badge>
          <h2 className="text-3xl sm:text-4xl font-black text-foreground mb-4">
            Últimas Novidades
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Fique por dentro de todas as atualizações, eventos e novidades da nossa comunidade
          </p>
        </div>

        {/* Featured Post */}
        {featuredPost && (
          <div className="mb-16">
            <Card className="overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300 group">
              <div className="grid lg:grid-cols-2 gap-0">
                {/* IMAGEM CLICÁVEL */}
                <Link href={`/blog/${featuredPost.id}`} className="relative h-64 lg:h-auto block">
                  <Image
                    src={featuredPost.image || "/placeholder.svg"}
                    alt={featuredPost.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500 rounded-r-lg lg:rounded-r-lg"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-accent text-accent-foreground">Destaque</Badge>
                  </div>
                </Link>

                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <div className="flex items-center space-x-4 mb-4">
                    <Badge variant="outline" className="text-primary border-primary/30">
                      {featuredPost.category}
                    </Badge>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-1" />
                      {new Date(featuredPost.publishedAt).toLocaleDateString("pt-BR")}
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Clock className="w-4 h-4 mr-1" />
                      {featuredPost.readTime}
                    </div>
                  </div>

                  {/* TÍTULO CLICÁVEL */}
                  <Link href={`/blog/${featuredPost.id}`}>
                    <h3 className="text-2xl lg:text-3xl font-black text-card-foreground mb-4 group-hover:text-primary transition-colors">
                      {featuredPost.title}
                    </h3>
                  </Link>

                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {featuredPost.excerpt}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Image
                        src={featuredPost.author.avatar || "/placeholder.svg"}
                        alt={featuredPost.author.name}
                        width={40}
                        height={40}
                        className="rounded-full"
                      />
                      <div>
                        <p className="font-medium text-card-foreground">
                          {featuredPost.author.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {featuredPost.author.role}
                        </p>
                      </div>
                    </div>

                    <Link href={`/blog/${featuredPost.id}`}>
                      <Button className="group/btn font-bold">
                        Ler Mais
                        <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Regular Posts Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {regularPosts.map((post) => (
            <Card
              key={post.id}
              className="overflow-hidden bg-card/80 backdrop-blur-sm border-border/50 hover:border-border transition-all duration-300 hover:scale-105 group"
            >
              {/* IMAGEM CLICÁVEL */}
              <Link href={`/blog/${post.id}`} className="relative h-48 block">
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4">
                  <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
                    {post.category}
                  </Badge>
                </div>
              </Link>

              <div className="p-6">
                <div className="flex items-center space-x-4 mb-3 text-sm text-muted-foreground">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(post.publishedAt).toLocaleDateString("pt-BR")}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    {post.readTime}
                  </div>
                </div>

                {/* TÍTULO CLICÁVEL */}
                <Link href={`/blog/${post.id}`}>
                  <h3 className="text-xl font-black text-card-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {post.title}
                  </h3>
                </Link>

                <p className="text-muted-foreground mb-4 line-clamp-3 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Image
                      src={post.author.avatar || "/placeholder.svg"}
                      alt={post.author.name}
                      width={32}
                      height={32}
                      className="rounded-full"
                    />
                    <div>
                      <p className="text-sm font-medium text-card-foreground">
                        {post.author.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {post.author.role}
                      </p>
                    </div>
                  </div>

                  <Link href={`/blog/${post.id}`}>
                    <Button variant="ghost" size="sm" className="group/btn font-bold">
                      Ler Mais
                      <ArrowRight className="ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link href="/blog">
            <Button
              variant="outline"
              size="lg"
              className="border-2 hover:text-white border-primary/30 hover:border-primary hover:bg-primary/10 text-foreground font-semibold px-8 py-3 rounded-full transition-all duration-300 hover:scale-105 group bg-transparent"
            >
              Ver Todos os Posts
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  )
}
