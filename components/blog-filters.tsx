"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface BlogFiltersProps {
  categories: string[]
}

export function BlogFilters({ categories }: BlogFiltersProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")

  return (
    <div className="glass-card p-6 mb-8 display-none">
      <div className="flex flex-col lg:flex-row gap-4 items-center justify-between display-none">
        <div className="flex flex-wrap gap-2">
          <Button
            variant={selectedCategory === "all" ? "default" : "outline"}
            onClick={() => setSelectedCategory("all")}
            className={selectedCategory === "all" ? "gaming-button" : ""}
          >
            Todos
          </Button>
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={selectedCategory === category ? "gaming-button" : ""}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="relative w-full lg:w-80 display-none">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 display-none" />
          <Input
            placeholder="Buscar posts..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 apple-input"
          />
        </div>
      </div>
    </div>
  )
}
