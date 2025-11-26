import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PlayerStats } from "@/components/player-stats"
import { BlogSection } from "@/components/blog-section"
import { Footer } from "@/components/footer"
import { FeaturesSection } from "@/components/features-section"
import { CTASection } from "@/components/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <PlayerStats />
        <FeaturesSection />
        <BlogSection />
        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
