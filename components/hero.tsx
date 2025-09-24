"use client"

import { Button } from "@/components/ui/button"
import { Sparkles, Trophy, Zap } from "lucide-react"

export function Hero() {
  return (
    <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8">
            <Sparkles className="h-4 w-4 text-primary mr-2" />
            <span className="text-sm font-medium text-primary">Experiência Premium</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent">
              Raspadinhas
            </span>
            <br />
            <span className="font-serif italic text-primary">Luxuosas</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Descubra prêmios incríveis em nossa plataforma premium de raspadinhas online. Cada cartela é uma nova
            oportunidade de ganhar.
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">R$ 2.5M+</div>
              <div className="text-muted-foreground">Em Prêmios Distribuídos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Jogadores Ativos</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">98%</div>
              <div className="text-muted-foreground">Taxa de Satisfação</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="gold-gradient text-black font-semibold text-lg px-8 py-4 h-auto pulse-gold">
              <Trophy className="h-5 w-5 mr-2" />
              Começar a Jogar
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 h-auto border-primary/30 hover:bg-primary/10 bg-transparent"
            >
              <Zap className="h-5 w-5 mr-2" />
              Ver Prêmios
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-muted-foreground text-sm">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-success rounded-full mr-2" />
              Pagamentos Seguros
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-success rounded-full mr-2" />
              Licenciado & Regulamentado
            </div>
            <div className="flex items-center">
              <div className="w-2 h-2 bg-success rounded-full mr-2" />
              Suporte 24/7
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
