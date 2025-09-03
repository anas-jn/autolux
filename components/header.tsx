"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X, Car } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <Car className="h-8 w-8 text-secondary" />
            <span className="text-xl font-bold text-primary">AutoLoc.ma</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#accueil" className="text-foreground hover:text-secondary transition-colors">
              Accueil
            </a>
            <a href="#nos-voitures" className="text-foreground hover:text-secondary transition-colors">
              Nos voitures
            </a>
            <a href="#reserver" className="text-foreground hover:text-secondary transition-colors">
              Réserver
            </a>
            <a href="#contact" className="text-foreground hover:text-secondary transition-colors">
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:flex">
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Réserver maintenant
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden p-2 rounded-md text-foreground hover:text-secondary transition-colors"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <nav className="flex flex-col space-y-4">
              <a
                href="#accueil"
                className="text-foreground hover:text-secondary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Accueil
              </a>
              <a
                href="#nos-voitures"
                className="text-foreground hover:text-secondary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Nos voitures
              </a>
              <a
                href="#reserver"
                className="text-foreground hover:text-secondary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Réserver
              </a>
              <a
                href="#contact"
                className="text-foreground hover:text-secondary transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground mt-4">
                Réserver maintenant
              </Button>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
