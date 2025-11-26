import { Header } from "@/components/header"
import { getBlogPosts, getCategories } from "@/lib/blog-data"
import { BlogGrid } from "@/components/blog-grid"
import { BlogFilters } from "@/components/blog-filters"

export default function BlogPage() {
  const posts = getBlogPosts()
  const categories = getCategories()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-4">Blog & Notícias</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Fique por dentro de todas as atualizações, eventos e novidades da nossa comunidade de roleplay
            </p>
          </div>

          <BlogFilters categories={categories} />
          <BlogGrid posts={posts} />
        </div>
      </main>
    </div>
  )
}
