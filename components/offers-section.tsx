"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Star, Zap, Crown, Calendar, Users } from "lucide-react"

export function OffersSection() {
  const [timeLeft, setTimeLeft] = useState({
    days: 2,
    hours: 14,
    minutes: 32,
    seconds: 45,
  })

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 }
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 }
        } else if (prev.hours > 0) {
          return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 }
        } else if (prev.days > 0) {
          return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 }
        }
        return prev
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const offers = [
    {
      title: "Offre Flash Weekend",
      description:
        "Échappée parfaite : louez 3 jours consécutifs et ne payez que 2 jours. Idéal pour vos escapades de fin de semaine avec un véhicule premium entièrement équipé.",
      discount: "-33%",
      originalPrice: "1500",
      newPrice: "1000",
      badge: "Limitée",
      icon: <Zap className="h-6 w-6" />,
      features: [
        "Assurance tous risques incluse",
        "Kilométrage illimité sur tout le Maroc",
        "Premier plein de carburant offert",
        "Assistance routière 24h/24",
      ],
    },
    {
      title: "Pack Luxe Mensuel",
      description:
        "Solution premium pour vos besoins de mobilité longue durée. Véhicule haut de gamme avec service conciergerie personnalisé et maintenance complète prise en charge.",
      discount: "-25%",
      originalPrice: "15000",
      newPrice: "11250",
      badge: "Populaire",
      icon: <Crown className="h-6 w-6" />,
      features: [
        "Véhicule de luxe récent (BMW, Mercedes, Audi)",
        "Service conciergerie dédié",
        "Maintenance et entretien inclus",
        "Remplacement immédiat en cas de panne",
      ],
    },
    {
      title: "Groupe & Famille",
      description:
        "Offre spéciale pour les groupes et familles nombreuses. Réduction progressive selon le nombre de véhicules loués simultanément, avec accompagnement personnalisé.",
      discount: "-20%",
      originalPrice: "800",
      newPrice: "640",
      badge: "Nouveau",
      icon: <Users className="h-6 w-6" />,
      features: [
        "Réduction à partir de 3 véhicules",
        "Guide touristique francophone disponible",
        "Support client dédié 24h/7j",
        "Coordination des livraisons groupées",
      ],
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-background via-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm font-semibold">
            <Star className="h-4 w-4 mr-2" />
            Offres Spéciales
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">Offres Exceptionnelles</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Profitez de nos promotions exclusives soigneusement conçues pour vous offrir le meilleur rapport
            qualité-prix sur nos véhicules premium
          </p>
        </div>

        {/* Countdown Timer */}
        <div className="bg-card border border-border rounded-2xl p-8 mb-12 text-center shadow-lg">
          <div className="flex items-center justify-center mb-4">
            <Clock className="h-6 w-6 text-secondary mr-2" />
            <span className="text-lg font-semibold text-foreground">Offre Flash se termine dans :</span>
          </div>
          <div className="flex justify-center gap-4 text-center">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="bg-secondary/10 rounded-lg p-4 min-w-[80px]">
                <div className="text-3xl font-bold text-secondary">{value.toString().padStart(2, "0")}</div>
                <div className="text-sm text-muted-foreground capitalize">{unit}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Offers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {offers.map((offer, index) => (
            <Card
              key={index}
              className="relative overflow-hidden border-2 hover:border-secondary/50 transition-all duration-300 hover:shadow-xl group"
            >
              <div className="absolute top-4 right-4">
                <Badge variant={offer.badge === "Populaire" ? "default" : "secondary"} className="font-semibold">
                  {offer.badge}
                </Badge>
              </div>

              <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-secondary/10 rounded-lg text-secondary">{offer.icon}</div>
                  <Badge variant="outline" className="text-secondary border-secondary">
                    {offer.discount}
                  </Badge>
                </div>
                <CardTitle className="text-xl font-bold text-foreground group-hover:text-secondary transition-colors">
                  {offer.title}
                </CardTitle>
                <p className="text-muted-foreground text-sm text-pretty">{offer.description}</p>
              </CardHeader>

              <CardContent className="space-y-6">
                {/* Pricing */}
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-secondary">{offer.newPrice} DH</span>
                    <span className="text-lg text-muted-foreground line-through">{offer.originalPrice} DH</span>
                  </div>
                  <p className="text-sm text-muted-foreground">par jour</p>
                </div>

                {/* Features */}
                <ul className="space-y-2">
                  {offer.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 bg-secondary rounded-full"></div>
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold py-3 rounded-xl transition-all duration-300 hover:scale-105">
                  Réserver maintenant
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <p className="text-muted-foreground mb-6">
            Besoin d'aide pour choisir l'offre qui vous convient ? Nos experts sont là pour vous conseiller
          </p>
          <Button
            variant="outline"
            size="lg"
            className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            <Calendar className="h-5 w-5 mr-2" />
            Planifier un appel gratuit
          </Button>
        </div>
      </div>
    </section>
  )
}
