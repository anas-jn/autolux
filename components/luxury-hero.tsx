"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Play, ChevronDown, Star, Award, Users } from "lucide-react"

export function LuxuryHero() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false)

  const heroSlides = [
    {
      image: "/luxury-black-bmw-sedan-on-mountain-road-at-sunset.jpg",
      title: "L'Excellence Automobile",
      subtitle: "Redéfinit Votre Voyage",
    },
    {
      image: "/white-tesla-model-s-in-modern-city-at-night.jpg",
      title: "Innovation Électrique",
      subtitle: "Pour un Futur Durable",
    },
    {
      image: "/silver-mercedes-benz-s-class-in-luxury-hotel-entra.jpg",
      title: "Confort Premium",
      subtitle: "À Chaque Kilomètre",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [heroSlides.length])

  return (
    <>
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        {/* Background Slides */}
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img src={slide.image || "/placeholder.svg"} alt={slide.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/40"></div>
          </div>
        ))}

        {/* Content */}
        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
          <div className="animate-fade-in-up">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <Star className="h-6 w-6 text-secondary fill-current" />
              <span className="text-secondary font-semibold tracking-widest uppercase text-sm">Expérience Premium</span>
              <Star className="h-6 w-6 text-secondary fill-current" />
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-balance leading-tight">
              {heroSlides[currentSlide].title}
              <span className="block text-secondary text-4xl md:text-5xl mt-2">
                {heroSlides[currentSlide].subtitle}
              </span>
            </h1>

            <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto text-pretty leading-relaxed">
              Découvrez notre collection exclusive de véhicules de prestige soigneusement sélectionnés. Vivez une
              expérience de conduite d'exception avec nos services premium personnalisés, disponibles dans tout le
              Maroc.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <Button
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 hover:shadow-2xl"
                onClick={() => document.getElementById("nos-voitures")?.scrollIntoView({ behavior: "smooth" })}
              >
                Découvrir la Collection
              </Button>
              <Button
                variant="outline"
                className="border-2 border-white text-white hover:bg-white hover:text-black px-8 py-4 text-lg font-semibold rounded-full transition-all duration-300 hover:scale-105 backdrop-blur-sm bg-transparent"
                onClick={() => setIsVideoModalOpen(true)}
              >
                <Play className="h-5 w-5 mr-2" />
                Voir la Vidéo
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-md mx-auto">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-6 w-6 text-secondary" />
                </div>
                <div className="text-2xl font-bold text-secondary">50+</div>
                <div className="text-sm text-white/80">Véhicules Premium</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-secondary" />
                </div>
                <div className="text-2xl font-bold text-secondary">1000+</div>
                <div className="text-sm text-white/80">Clients Satisfaits</div>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Star className="h-6 w-6 text-secondary fill-current" />
                </div>
                <div className="text-2xl font-bold text-secondary">4.9</div>
                <div className="text-sm text-white/80">Note Moyenne</div>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-white/70" />
        </div>

        {/* Slide Indicators */}
        <div className="absolute bottom-8 right-8 flex space-x-2">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide ? "bg-secondary scale-125" : "bg-white/50 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </section>

      {isVideoModalOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-2xl overflow-hidden max-w-4xl w-full shadow-2xl">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h3 className="text-2xl font-bold text-foreground">Découvrez AutoLux.ma</h3>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsVideoModalOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </Button>
            </div>
            <div className="aspect-video">
              <iframe
                width="100%"
                height="100%"
                src="https://www.youtube.com/watch?v=bWlgfsU9JJk"
                title="AutoLux.ma - Présentation"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              ></iframe>
            </div>
            <div className="p-6 bg-card/50">
              <p className="text-muted-foreground text-center">
                Découvrez l'excellence de nos services et la qualité exceptionnelle de notre flotte premium
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
