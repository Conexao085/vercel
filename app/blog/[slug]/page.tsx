"use client"

import { notFound } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { Header } from "@/components/header"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { Calendar, Clock, ArrowLeft, Share2, Eye, Play } from "lucide-react"
import { getBlogPost } from "@/lib/blog-data"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"



export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)

  if (!post) {
    notFound()
  }

  // Dentro do seu componente:
const router = useRouter()

  // Estado para o botão compartilhar
  const [copied, setCopied] = useState(false)

  const handleShareClick = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Erro ao copiar URL:", err)
    }
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <div className="relative h-96 lg:h-[500px] overflow-hidden">
          <Image
            src={`/abstract-geometric-shapes.png?height=500&width=1200&query=${post.category.toLowerCase()}`}
            alt={post.title}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/50 to-transparent" />

          <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-12">
            <div className="container mx-auto">
              <Link href="/blog">
                <Button variant="ghost" className="mb-6 text-white hover:bg-white/20">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Voltar ao Blog
                </Button>
              </Link>

              <div className="max-w-4xl">
                <div className="flex items-center space-x-4 mb-4">
                  <Badge className="bg-accent text-accent-foreground gaming-badge">{post.category}</Badge>
                  {post.featured && <Badge className="bg-primary text-primary-foreground">Destaque</Badge>}
                  <div className="flex items-center text-white/80">
                    <Calendar className="w-4 h-4 mr-1" />
                    {new Date(post.publishedAt).toLocaleDateString("pt-BR")}
                  </div>
                  <div className="flex items-center text-white/80">
                    <Clock className="w-4 h-4 mr-1" />
                    {post.readTime}
                  </div>
                  <div className="flex items-center text-white/80">
                    <Eye className="w-4 h-4 mr-1" />
                    {post.views}
                  </div>
                </div>

                <h1 className="text-3xl lg:text-5xl font-bold text-white mb-4 text-balance">{post.title}</h1>

                <p className="text-lg lg:text-xl text-white/90 leading-relaxed">{post.excerpt}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Article Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="max-w-4xl mx-auto">
            {/* Author Info */}
            <Card className="glass-card p-6 mb-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <Image
                    src={post.author.avatar || "/placeholder.svg?height=60&width=60&query=professional avatar"}
                    alt={post.author.name}
                    width={60}
                    height={60}
                    className="rounded-full"
                  />
                  <div>
                    <h3 className="font-semibold text-foreground">{post.author.name}</h3>
                    <p className="text-muted-foreground">{post.author.role}</p>
                  </div>
                </div>

                {/* Botão Compartilhar */}
                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="apple-button"
                    onClick={handleShareClick}
                  >
                    <Share2 className="w-4 h-4 mr-1" />
                    {copied ? "Copiado" : "Compartilhar"}
                  </Button>
                </div>
              </div>
            </Card>

            {/* Video Section */}
            {post.videoUrl && (
              <Card className="glass-card p-6 mb-8">
                <div className="flex items-center mb-4">
                  <Play className="w-5 h-5 mr-2 text-accent" />
                  <h3 className="text-lg font-semibold text-foreground">Vídeo do Post</h3>
                </div>
                <div className="relative aspect-video rounded-xl overflow-hidden">
                  <iframe src={post.videoUrl} title={post.title} className="w-full h-full" allowFullScreen />
                </div>
              </Card>
            )}

            {/* Article Content */}
            <Card className="glass-card p-8 mb-8">
              <div className="prose prose-lg max-w-none prose-headings:text-foreground prose-p:text-muted-foreground prose-strong:text-foreground prose-ul:text-muted-foreground prose-ol:text-muted-foreground">
                <div
                  dangerouslySetInnerHTML={{
                    __html: post.content
                      .replace(/\n/g, "<br>")
                      .replace(/## (.*?)<br>/g, '<h2 class="text-2xl font-bold text-foreground mt-8 mb-4">$1</h2>')
                      .replace(/### (.*?)<br>/g, '<h3 class="text-xl font-semibold text-foreground mt-6 mb-3">$1</h3>')
                      .replace(/# (.*?)<br>/g, '<h1 class="text-3xl font-bold text-foreground mt-8 mb-6">$1</h1>')
                      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold text-foreground">$1</strong>')
                      .replace(/\*(.*?)\*/g, '<em class="italic">$1</em>')
                      .replace(/- (.*?)<br>/g, '<li class="ml-4 mb-2">$1</li>')
                      .replace(/<li/g, "<ul><li")
                      .replace(/li>/g, "li></ul>")
                      .replace(/<\/ul><ul>/g, ""),
                  }}
                />
              </div>
            </Card>

            {/* Tags */}
            <Card className="glass-card p-6 mb-8">
              <h3 className="text-lg font-semibold text-foreground mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="gaming-badge">
                    {tag}
                  </Badge>
                ))}
              </div>
            </Card>

            {/* Call to Action */}
            <Card className="glass-card p-8 text-center glow-green">
              <h3 className="text-2xl font-bold text-foreground mb-4">Pronto para Começar sua Jornada?</h3>
              <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                Entre na nossa cidade de roleplay e viva experiências únicas com centenas de outros jogadores!
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="px-8 discord-button">
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515a.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0a12.64 12.64 0 0 0-.617-1.25a.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057a19.9 19.9 0 0 0 5.993 3.03a.078.078 0 0 0 .084-.028a14.09 14.09 0 0 0 1.226-1.994a.076.076 0 0 0-.041-.106a13.107 13.107 0 0 1-1.872-.892a.077.077 0 0 1-.008-.128a10.2 10.2 0 0 0 .372-.292a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127a12.299 12.299 0 0 1-1.873.892a.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028a19.839 19.839 0 0 0 6.002-3.03a.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.956-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42c0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419c0-1.333.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.c0 1.333-.946 2.418-2.157 2.418z" />
                  </svg>
                  Entrar no Discord
                </Button>
               <Button
  variant="outline"
  size="lg"
  className="px-8 apple-button bg-transparent"
  onClick={() => router.push("/blog")}
>
  Conhecer Mais
</Button>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}