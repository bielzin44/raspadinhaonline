import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { GameGrid } from "@/components/game-grid"
import { PrizeShowcase } from "@/components/prize-showcase"
import { HowToPlay } from "@/components/how-to-play"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <GameGrid />
        <PrizeShowcase />
        <HowToPlay />
      </main>
      <Footer />
    </div>
  )
}
