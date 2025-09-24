"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trophy, Medal, Award, Star } from "lucide-react"

const recentWinners = [
  {
    id: 1,
    name: "Maria S.",
    prize: "R$ 50.000",
    game: "Tesouro Dourado",
    time: "2 horas atrás",
    icon: Trophy,
    color: "text-yellow-500",
  },
  {
    id: 2,
    name: "João P.",
    prize: "R$ 25.000",
    game: "Diamante Real",
    time: "5 horas atrás",
    icon: Medal,
    color: "text-blue-500",
  },
  {
    id: 3,
    name: "Ana L.",
    prize: "R$ 100.000",
    game: "Fortuna Imperial",
    time: "1 dia atrás",
    icon: Award,
    color: "text-purple-500",
  },
  {
    id: 4,
    name: "Carlos M.",
    prize: "R$ 15.000",
    game: "Estrela da Sorte",
    time: "2 dias atrás",
    icon: Star,
    color: "text-pink-500",
  },
]

const bigPrizes = [
  { amount: "R$ 1.000.000", game: "Raio Dourado", available: 3 },
  { amount: "R$ 500.000", game: "Fortuna Imperial", available: 8 },
  { amount: "R$ 250.000", game: "Estrela da Sorte", available: 15 },
  { amount: "R$ 100.000", game: "Diamante Real", available: 25 },
]

export function PrizeShowcase() {
  return (
    <section id="premios" className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">Prêmios</span>
            <span className="font-serif italic text-primary block">Incríveis</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Veja os grandes prêmios disponíveis e os últimos ganhadores da nossa plataforma.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Recent Winners */}
          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <Trophy className="h-6 w-6 text-primary mr-2" />
              Ganhadores Recentes
            </h3>
            <div className="space-y-4">
              {recentWinners.map((winner) => {
                const IconComponent = winner.icon
                return (
                  <Card
                    key={winner.id}
                    className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors"
                  >
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div className={`p-2 rounded-lg bg-muted ${winner.color}`}>
                            <IconComponent className="h-4 w-4" />
                          </div>
                          <div>
                            <div className="font-semibold">{winner.name}</div>
                            <div className="text-sm text-muted-foreground">{winner.game}</div>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold text-lg text-primary">{winner.prize}</div>
                          <div className="text-sm text-muted-foreground">{winner.time}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>

          {/* Big Prizes Available */}
          <div>
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <Award className="h-6 w-6 text-primary mr-2" />
              Grandes Prêmios Disponíveis
            </h3>
            <div className="space-y-4">
              {bigPrizes.map((prize, index) => (
                <Card
                  key={index}
                  className="border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/30 transition-colors prize-glow"
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-bold text-xl text-primary mb-1">{prize.amount}</div>
                        <div className="text-muted-foreground">{prize.game}</div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary" className="bg-success/10 text-success border-success/20">
                          {prize.available} disponíveis
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">R$ 2.5M</div>
            <div className="text-muted-foreground">Distribuídos Este Mês</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">1,247</div>
            <div className="text-muted-foreground">Ganhadores Esta Semana</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">R$ 1M</div>
            <div className="text-muted-foreground">Maior Prêmio Individual</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-2">24/7</div>
            <div className="text-muted-foreground">Sorteios Disponíveis</div>
          </div>
        </div>
      </div>
    </section>
  )
}
