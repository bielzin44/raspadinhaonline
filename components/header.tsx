"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Crown, Wallet, User } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/80 backdrop-blur-xl">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Crown className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
              LuxScratch
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#jogos" className="text-foreground/80 hover:text-primary transition-colors">
              Jogos
            </a>
            <a href="#premios" className="text-foreground/80 hover:text-primary transition-colors">
              Prêmios
            </a>
            <a href="#como-jogar" className="text-foreground/80 hover:text-primary transition-colors">
              Como Jogar
            </a>
            <a href="#resultados" className="text-foreground/80 hover:text-primary transition-colors">
              Resultados
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-foreground/80">
              <Wallet className="h-4 w-4 mr-2" />
              R$ 0,00
            </Button>
            <Button variant="ghost" size="sm">
              <User className="h-4 w-4 mr-2" />
              Entrar
            </Button>
            <Button className="gold-gradient text-black font-semibold">Cadastrar</Button>
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/40">
            <nav className="flex flex-col space-y-4">
              <a href="#jogos" className="text-foreground/80 hover:text-primary transition-colors">
                Jogos
              </a>
              <a href="#premios" className="text-foreground/80 hover:text-primary transition-colors">
                Prêmios
              </a>
              <a href="#como-jogar" className="text-foreground/80 hover:text-primary transition-colors">
                Como Jogar
              </a>
              <a href="#resultados" className="text-foreground/80 hover:text-primary transition-colors">
                Resultados
              </a>
              <div className="flex flex-col space-y-2 pt-4 border-t border-border/40">
                <Button variant="ghost" size="sm" className="justify-start">
                  <User className="h-4 w-4 mr-2" />
                  Entrar
                </Button>
                <Button className="gold-gradient text-black font-semibold">Cadastrar</Button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
