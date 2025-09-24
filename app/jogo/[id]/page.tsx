"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { useParams, useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, RotateCcw, Trophy, Coins } from "lucide-react"

// Simulação de dados do jogo
const gameData = {
  "1": {
    name: "Tesouro Dourado",
    price: "R$ 5,00",
    maxPrize: "R$ 50.000",
    symbols: ["👑", "💎", "🏆", "💰", "⭐", "🎯"],
    winningCombination: ["👑", "👑", "👑"],
    prizes: {
      "👑👑👑": 50000,
      "💎💎💎": 25000,
      "🏆🏆🏆": 10000,
      "💰💰💰": 5000,
      "⭐⭐⭐": 1000,
      "🎯🎯🎯": 500,
    },
  },
}

export default function GamePage() {
  const params = useParams()
  const router = useRouter()
  const gameId = params.id as string
  const game = gameData[gameId as keyof typeof gameData]

  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [isScratching, setIsScratching] = useState(false)
  const [scratchedArea, setScratchedArea] = useState(0)
  const [gameResult, setGameResult] = useState<string[]>([])
  const [isGameComplete, setIsGameComplete] = useState(false)
  const [prize, setPrize] = useState(0)
  const [isWinner, setIsWinner] = useState(false)

  // Gerar resultado do jogo
  useEffect(() => {
    if (game) {
      // Simular resultado (20% chance de ganhar)
      const isWinning = Math.random() < 0.2
      if (isWinning) {
        const winningSymbols = Object.keys(game.prizes)
        const randomWin = winningSymbols[Math.floor(Math.random() * winningSymbols.length)]
        const symbols = randomWin.match(/.{1,2}/g) || []
        setGameResult(symbols)
        setPrize(game.prizes[randomWin as keyof typeof game.prizes])
        setIsWinner(true)
      } else {
        // Resultado perdedor
        const shuffled = [...game.symbols].sort(() => Math.random() - 0.5)
        setGameResult(shuffled.slice(0, 3))
      }
    }
  }, [game])

  // Configurar canvas para raspar
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Desenhar camada de prata
    ctx.fillStyle = "#c0c0c0"
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // Adicionar textura
    ctx.fillStyle = "#e0e0e0"
    for (let i = 0; i < 100; i++) {
      ctx.fillRect(Math.random() * canvas.width, Math.random() * canvas.height, 2, 2)
    }
  }, [])

  const handleScratch = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas || isGameComplete) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.globalCompositeOperation = "destination-out"
    ctx.beginPath()
    ctx.arc(x, y, 20, 0, 2 * Math.PI)
    ctx.fill()

    // Calcular área raspada
    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height)
    const pixels = imageData.data
    let transparentPixels = 0

    for (let i = 3; i < pixels.length; i += 4) {
      if (pixels[i] === 0) transparentPixels++
    }

    const scratchPercentage = (transparentPixels / (canvas.width * canvas.height)) * 100
    setScratchedArea(scratchPercentage)

    if (scratchPercentage > 50 && !isGameComplete) {
      setIsGameComplete(true)
    }
  }

  const resetGame = () => {
    setIsGameComplete(false)
    setScratchedArea(0)
    setIsScratching(false)

    // Redesenhar canvas
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    ctx.globalCompositeOperation = "source-over"
    ctx.fillStyle = "#c0c0c0"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
  }

  if (!game) {
    return <div>Jogo não encontrado</div>
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button variant="ghost" onClick={() => router.back()} className="flex items-center">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Voltar
          </Button>
          <h1 className="text-2xl font-bold text-primary">{game.name}</h1>
          <div className="text-right">
            <div className="text-sm text-muted-foreground">Preço</div>
            <div className="text-lg font-bold text-primary">{game.price}</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Game Area */}
          <div className="lg:col-span-2">
            <Card className="border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Raspe para Revelar</span>
                  <Badge variant="secondary" className="bg-primary/10 text-primary">
                    {scratchedArea.toFixed(0)}% Raspado
                  </Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  {/* Resultado por baixo */}
                  <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg">
                    <div className="flex space-x-8">
                      {gameResult.map((symbol, index) => (
                        <div
                          key={index}
                          className="w-20 h-20 bg-card rounded-lg flex items-center justify-center text-4xl border-2 border-primary/30"
                        >
                          {symbol}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Canvas para raspar */}
                  <canvas
                    ref={canvasRef}
                    width={400}
                    height={200}
                    className="w-full h-48 cursor-crosshair rounded-lg"
                    onMouseDown={() => setIsScratching(true)}
                    onMouseUp={() => setIsScratching(false)}
                    onMouseMove={isScratching ? handleScratch : undefined}
                    onClick={handleScratch}
                  />
                </div>

                {/* Controles */}
                <div className="flex justify-center mt-6 space-x-4">
                  <Button variant="outline" onClick={resetGame} className="flex items-center bg-transparent">
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Nova Cartela
                  </Button>
                  {scratchedArea > 30 && (
                    <Button onClick={() => setIsGameComplete(true)} className="gold-gradient text-black font-semibold">
                      Revelar Tudo
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Resultado */}
            {isGameComplete && (
              <Card className={`border-2 ${isWinner ? "border-success bg-success/5" : "border-muted"}`}>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    {isWinner ? (
                      <>
                        <Trophy className="h-5 w-5 text-success mr-2" />
                        Parabéns!
                      </>
                    ) : (
                      <>
                        <Coins className="h-5 w-5 text-muted-foreground mr-2" />
                        Tente Novamente
                      </>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {isWinner ? (
                    <div>
                      <div className="text-3xl font-bold text-success mb-2">R$ {prize.toLocaleString("pt-BR")}</div>
                      <p className="text-muted-foreground mb-4">Você ganhou! O prêmio será creditado em sua conta.</p>
                      <Button className="w-full gold-gradient text-black font-semibold">Resgatar Prêmio</Button>
                    </div>
                  ) : (
                    <div>
                      <p className="text-muted-foreground mb-4">
                        Não foi desta vez, mas não desista! Tente outra cartela.
                      </p>
                      <Button className="w-full bg-transparent" variant="outline">
                        Jogar Novamente
                      </Button>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}

            {/* Tabela de Prêmios */}
            <Card>
              <CardHeader>
                <CardTitle>Tabela de Prêmios</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {Object.entries(game.prizes).map(([combination, prize]) => (
                    <div key={combination} className="flex justify-between items-center">
                      <div className="flex space-x-1">
                        {combination.match(/.{1,2}/g)?.map((symbol, index) => (
                          <span key={index} className="text-lg">
                            {symbol}
                          </span>
                        ))}
                      </div>
                      <div className="font-semibold text-primary">R$ {prize.toLocaleString("pt-BR")}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Instruções */}
            <Card>
              <CardHeader>
                <CardTitle>Como Jogar</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="list-decimal list-inside space-y-2 text-sm text-muted-foreground">
                  <li>Clique e arraste sobre a área prateada para raspar</li>
                  <li>Revele os três símbolos escondidos</li>
                  <li>Combine três símbolos iguais para ganhar</li>
                  <li>Consulte a tabela de prêmios ao lado</li>
                </ol>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
