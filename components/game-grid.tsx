"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Coins, Star, Zap, Crown, Diamond, Gem } from "lucide-react"

const games = [
  {
    id: 1,
    name: "Tesouro Dourado",
    price: "R$ 5,00",
    maxPrize: "R$ 50.000",
    icon: Crown,
    color: "from-yellow-400 to-yellow-600",
    popularity: "Mais Popular",
    odds: "1:4.5",
  },
  {
    id: 2,
    name: "Diamante Real",
    price: "R$ 10,00",
    maxPrize: "R$ 100.000",
    icon: Diamond,
    color: "from-blue-400 to-blue-600",
    popularity: "Premium",
    odds: "1:3.8",
  },
  {
    id: 3,
    name: "Fortuna Imperial",
    price: "R$ 20,00",
    maxPrize: "R$ 500.000",
    icon: Gem,
    color: "from-purple-400 to-purple-600",
    popularity: "VIP",
    odds: "1:3.2",
  },
  {
    id: 4,
    name: "Sorte de Ouro",
    price: "R$ 2,00",
    maxPrize: "R$ 10.000",
    icon: Coins,
    color: "from-green-400 to-green-600",
    popularity: "Iniciante",
    odds: "1:5.0",
  },
  {
    id: 5,
    name: "Estrela da Sorte",
    price: "R$ 15,00",
    maxPrize: "R$ 250.000",
    icon: Star,
    color: "from-pink-400 to-pink-600",
    popularity: "Especial",
    odds: "1:3.5",
  },
  {
    id: 6,
    name: "Raio Dourado",
    price: "R$ 25,00",
    maxPrize: "R$ 1.000.000",
    icon: Zap,
    color: "from-orange-400 to-orange-600",
    popularity: "Jackpot",
    odds: "1:2.8",
  },
]

export function GameGrid() {
  return (
    <section id="jogos" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Escolha Sua
            </span>
            <span className="font-serif italic text-primary block">Raspadinha</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Diferentes valores, diferentes prêmios. Encontre a raspadinha perfeita para você.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game) => {
            const IconComponent = game.icon
            return (
              <Card
                key={game.id}
                className="group relative overflow-hidden border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:scale-105"
              >
                {/* Background Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-5 group-hover:opacity-10 transition-opacity`}
                />

                <CardContent className="p-6 relative z-10">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${game.color} text-white`}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                      {game.popularity}
                    </Badge>
                  </div>

                  {/* Game Info */}
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{game.name}</h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Preço:</span>
                      <span className="font-semibold text-primary">{game.price}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Prêmio Máximo:</span>
                      <span className="font-bold text-lg">{game.maxPrize}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-muted-foreground">Chance de Ganhar:</span>
                      <span className="font-semibold text-success">{game.odds}</span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Button className="w-full gold-gradient text-black font-semibold group-hover:scale-105 transition-transform">
                    Jogar Agora
                  </Button>
                </CardContent>

                {/* Shimmer Effect */}
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity" />
              </Card>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-muted-foreground mb-4">Não sabe qual escolher? Comece com nossa recomendação!</p>
          <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10 bg-transparent">
            Ver Recomendações Personalizadas
          </Button>
        </div>
      </div>
    </section>
  )
}
