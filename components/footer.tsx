"use client"

import { Crown, Facebook, Instagram, Twitter, Youtube } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-gradient-to-t from-muted/40 to-background border-t border-border/40">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Crown className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                LuxScratch
              </span>
            </div>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              A plataforma premium de raspadinhas online. Experiência luxuosa, prêmios incríveis e total segurança.
            </p>
            <div className="flex space-x-4">
              <Button size="sm" variant="ghost" className="hover:text-primary">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="hover:text-primary">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="hover:text-primary">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button size="sm" variant="ghost" className="hover:text-primary">
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Jogos */}
          <div>
            <h3 className="font-semibold mb-4 text-primary">Jogos</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Tesouro Dourado
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Diamante Real
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Fortuna Imperial
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Sorte de Ouro
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Estrela da Sorte
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Raio Dourado
                </a>
              </li>
            </ul>
          </div>

          {/* Suporte */}
          <div>
            <h3 className="font-semibold mb-4 text-primary">Suporte</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Central de Ajuda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Como Jogar
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Termos de Uso
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Jogo Responsável
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Contato
                </a>
              </li>
            </ul>
          </div>

          {/* Conta */}
          <div>
            <h3 className="font-semibold mb-4 text-primary">Sua Conta</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Fazer Login
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Criar Conta
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Meus Jogos
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Histórico
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Carteira
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors">
                  Configurações
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-border/40 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-muted-foreground text-sm mb-4 md:mb-0">
              © 2025 LuxScratch. Todos os direitos reservados.
            </div>
            <div className="flex items-center space-x-6 text-sm text-muted-foreground">
              <span>Licença: #12345-BR</span>
              <span>SSL Seguro</span>
              <span>+18 Anos</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
