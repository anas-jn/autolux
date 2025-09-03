"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Play, Star, Award, Zap, Crown, Users, ArrowRight } from "lucide-react"

export function CollectionShowcase() {
  const [activeCategory, setActiveCategory] = useState("luxury")

  const collections = {
    luxury: {
      title: "Collection Prestige",
      description: "Véhicules d'exception pour une expérience de conduite incomparable",
      icon: <Crown className="h-6 w-6" />,
      color: "from-amber-500/20 to-yellow-500/20",
      vehicles: [
        {
          name: "Mercedes-Benz Classe S",
          image: "/mercedes-s-class-luxury.jpg",
          price: "120€/jour",
          features: ["Massage seats", "Chauffeur disponible", "WiFi premium"],
        },
        {
          name: "BMW Série 7",
          image: "/bmw-7-series-luxury.jpg",
          price: "110€/jour",
          features: ["Écran arrière", "Climatisation 4 zones", "Audio Harman Kardon"],
        },
        {
          name: "Audi A8",
          image: "/audi-a8-luxury.jpg",
          price: "115€/jour",
          features: ["Conduite autonome", "Éclairage Matrix LED", "Suspension pneumatique"],
        },
      ],
    },
    sport: {
      title: "Collection Sport",
      description: "Performances exceptionnelles pour les passionnés de conduite",
      icon: <Zap className="h-6 w-6" />,
      color: "from-red-500/20 to-orange-500/20",
      vehicles: [
        {
          name: "Porsche 911 Carrera",
          image: "/porsche-911-sport.jpg",
          price: "200€/jour",
          features: ["0-100 en 4.2s", "Mode Sport+", "Échappement sport"],
        },
        {
          name: "BMW M3 Competition",
          image: "/bmw-m3-sport.jpg",
          price: "180€/jour",
          features: ["510 chevaux", "Différentiel M", "Freins carbone"],
        },
        {
          name: "Audi RS6 Avant",
          image: "/audi-rs6-sport.jpg",
          price: "190€/jour",
          features: ["600 chevaux", "Quattro Sport", "Suspension adaptative"],
        },
      ],
    },
    family: {
      title: "Collection Famille",
      description: "Espace et confort pour tous vos voyages en famille",
      icon: <Users className="h-6 w-6" />,
      color: "from-blue-500/20 to-cyan-500/20",
      vehicles: [
        {
          name: "Mercedes GLS 450",
          image: "/mercedes-gls-family.jpg",
          price: "85€/jour",
          features: ["7 places", "Coffre XXL", "Sièges chauffants"],
        },
        {
          name: "BMW X7 xDrive40i",
          image: "/bmw-x7-family.jpg",
          price: "90€/jour",
          features: ["Panoramique", "3ème rangée", "Aide au stationnement"],
        },
        {
          name: "Audi Q7 55 TFSI",
          image: "/audi-q7-family.jpg",
          price: "80€/jour",
          features: ["Quattro", "Virtual Cockpit", "Attelage disponible"],
        },
      ],
    },
  }

  const currentCollection = collections[activeCategory as keyof typeof collections]

  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/10 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm font-semibold">
            <Star className="h-4 w-4 mr-2" />
            Collections Exclusives
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Découvrez Nos Collections
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Chaque collection a été soigneusement conçue pour répondre à vos besoins spécifiques et vous offrir une
            expérience de conduite exceptionnelle
          </p>
        </div>

        {/* Category Selector */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex rounded-2xl border border-border bg-card p-2 shadow-lg">
            {Object.entries(collections).map(([key, collection]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-xl transition-all ${
                  activeCategory === key
                    ? "bg-secondary text-secondary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {collection.icon}
                {collection.title}
              </button>
            ))}
          </div>
        </div>

        {/* Collection Content */}
        <div className={`bg-gradient-to-br ${currentCollection.color} rounded-3xl p-8 mb-12 border border-border/50`}>
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="p-3 bg-secondary/20 rounded-full text-secondary">{currentCollection.icon}</div>
              <h3 className="text-3xl font-bold text-foreground">{currentCollection.title}</h3>
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{currentCollection.description}</p>
          </div>

          {/* Vehicles Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {currentCollection.vehicles.map((vehicle, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-xl transition-all duration-300 group border-border/50 bg-background/80 backdrop-blur-sm"
              >
                <div className="aspect-video overflow-hidden relative">
                  <img
                    src={vehicle.image || "/placeholder.svg"}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all"></div>
                  <Button
                    size="sm"
                    className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm"
                  >
                    <Play className="h-4 w-4" />
                  </Button>
                </div>
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-bold text-lg text-foreground group-hover:text-secondary transition-colors">
                      {vehicle.name}
                    </h4>
                    <Badge variant="secondary" className="font-semibold">
                      {vehicle.price}
                    </Badge>
                  </div>
                  <ul className="space-y-2">
                    {vehicle.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-secondary rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Collection CTA */}
          <div className="text-center">
            <Button
              size="lg"
              className="bg-secondary hover:bg-secondary/90 text-secondary-foreground px-8 py-4 rounded-xl font-semibold transition-all hover:scale-105"
            >
              Voir toute la {currentCollection.title.toLowerCase()}
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </div>
        </div>

        {/* Video Showcase */}
        <div className="bg-card rounded-3xl overflow-hidden shadow-xl border border-border/50">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <Badge variant="outline" className="w-fit mb-4 border-secondary text-secondary">
                <Award className="h-4 w-4 mr-2" />
                Expérience Premium
              </Badge>
              <h3 className="text-3xl font-bold text-foreground mb-4">Découvrez l'Art de l'Excellence Automobile</h3>
              <p className="text-muted-foreground mb-6 text-pretty">
                Plongez dans l'univers AutoLux.ma à travers notre vidéo exclusive. Découvrez nos installations,
                rencontrez notre équipe passionnée et explorez notre processus de sélection rigoureux qui garantit
                l'excellence de chaque véhicule de notre flotte.
              </p>
              <Button className="w-fit bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                <Play className="h-5 w-5 mr-2" />
                Regarder la présentation
              </Button>
            </div>
            <div className="relative aspect-video lg:aspect-auto">
              <img
                src="/autolux-showroom-interior.jpg"
                alt="AutoLux.ma Showroom"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                <Button
                  size="lg"
                  className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm border border-white/30 rounded-full p-6"
                >
                  <Play className="h-8 w-8" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
