"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, MousePointer, Gift, Smartphone } from "lucide-react"

const steps = [
  {
    id: 1,
    icon: CreditCard,
    title: "Escolha sua Raspadinha",
    description: "Selecione entre nossos jogos premium com diferentes valores e prêmios.",
    color: "from-blue-400 to-blue-600",
  },
  {
    id: 2,
    icon: MousePointer,
    title: "Raspe e Descubra",
    description: "Use o mouse ou toque na tela para raspar e revelar os símbolos escondidos.",
    color: "from-green-400 to-green-600",
  },
  {
    id: 3,
    icon: Gift,
    title: "Ganhe Prêmios",
    description: "Combine os símbolos corretos e ganhe prêmios instantâneos em dinheiro.",
    color: "from-yellow-400 to-yellow-600",
  },
  {
    id: 4,
    icon: Smartphone,
    title: "Receba na Hora",
    description: "Seus prêmios são creditados automaticamente na sua conta digital.",
    color: "from-purple-400 to-purple-600",
  },
]

export function HowToPlay() {
  return (
    <section id="como-jogar" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">Como</span>
            <span className="font-serif italic text-primary block">Jogar</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            É simples, rápido e seguro. Comece a ganhar em apenas 4 passos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => {
            const IconComponent = step.icon
            return (
              <Card
                key={step.id}
                className="relative group border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:scale-105"
              >
                <CardContent className="p-6 text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-black font-bold text-sm">
                      {step.id}
                    </div>
                  </div>

                  {/* Icon */}
                  <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${step.color} text-white mb-4 mt-4`}>
                    <IconComponent className="h-8 w-8" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{step.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                </CardContent>

                {/* Connection Line (except last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}
              </Card>
            )
          })}
        </div>

        {/* Demo Section */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto border-primary/20 bg-gradient-to-br from-primary/5 to-primary/10">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold mb-4">Experimente Gratuitamente</h3>
              <p className="text-muted-foreground mb-6">
                Teste nossa plataforma com uma raspadinha demo gratuita. Sem compromisso, sem cadastro necessário.
              </p>
              <Button size="lg" className="gold-gradient text-black font-semibold">
                Jogar Demo Grátis
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* FAQ Quick */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-lg font-semibold mb-3 text-primary">É seguro jogar?</h4>
            <p className="text-muted-foreground">
              Sim! Utilizamos criptografia de ponta e somos licenciados. Todos os jogos são auditados por empresas
              independentes.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-3 text-primary">Como recebo meus prêmios?</h4>
            <p className="text-muted-foreground">
              Os prêmios são creditados automaticamente na sua conta. Você pode sacar via PIX, transferência ou cartão
              pré-pago.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
