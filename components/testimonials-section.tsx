"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Star, Quote, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react"

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Youssef Benali",
      location: "Casablanca",
      rating: 5,
      date: "Il y a 2 semaines",
      text: "Une expérience absolument remarquable ! J'ai loué une BMW Série 3 pour mon mariage et le service a dépassé toutes mes attentes. La voiture était impeccable, livrée à l'heure exacte avec le plein fait. L'équipe d'AutoLux.ma a su comprendre l'importance de cet événement et a tout mis en œuvre pour que tout soit parfait. Un grand merci pour ce professionnalisme exemplaire !",
      car: "BMW Série 3",
      verified: true,
    },
    {
      name: "Fatima Alaoui",
      location: "Rabat",
      rating: 5,
      date: "Il y a 1 mois",
      text: "Après avoir testé plusieurs services de location, AutoLux.ma se démarque vraiment par sa qualité de service. La réservation en ligne est intuitive, les tarifs transparents sans frais cachés, et la Mercedes que j'ai louée était dans un état irréprochable. Le personnel est courtois et disponible. C'est désormais mon choix de référence pour tous mes déplacements professionnels.",
      car: "Mercedes Classe C",
      verified: true,
    },
    {
      name: "Ahmed Tazi",
      location: "Marrakech",
      rating: 5,
      date: "Il y a 3 semaines",
      text: "En tant que commercial, je loue régulièrement des véhicules et je peux affirmer qu'AutoLux.ma offre le meilleur rapport qualité-prix du marché. Les voitures sont toujours impeccables, bien entretenues et équipées des dernières technologies. Le service client est réactif et trouve toujours des solutions adaptées à mes besoins. Une entreprise sur laquelle on peut compter !",
      car: "Audi A4",
      verified: true,
    },
    {
      name: "Laila Benjelloun",
      location: "Fès",
      rating: 5,
      date: "Il y a 1 semaine",
      text: "Cliente fidèle depuis plus d'un an, je n'ai jamais été déçue par AutoLux.ma. Que ce soit pour des week-ends en famille ou des déplacements d'affaires, ils ont toujours le véhicule adapté à mes besoins. Les prix sont compétitifs, le service irréprochable et la flexibilité dans les horaires de prise en charge est un vrai plus. Je recommande les yeux fermés !",
      car: "Toyota Camry Hybrid",
      verified: true,
    },
  ]

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge variant="secondary" className="mb-4 px-4 py-2 text-sm font-semibold">
            <Star className="h-4 w-4 mr-2" />
            Témoignages Clients
          </Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            Ce que disent nos clients
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Plus de 10,000 clients satisfaits nous font confiance
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {[
            { number: "10,000+", label: "Clients satisfaits" },
            { number: "4.9/5", label: "Note moyenne" },
            { number: "50,000+", label: "Locations réussies" },
            { number: "99%", label: "Taux de satisfaction" },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">{stat.number}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Main Testimonial */}
        <div className="max-w-4xl mx-auto mb-12">
          <Card className="border-2 border-secondary/20 shadow-xl">
            <CardContent className="p-8 md:p-12">
              <div className="flex items-start gap-4 mb-6">
                <Quote className="h-8 w-8 text-secondary flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <p className="text-lg md:text-xl text-foreground leading-relaxed mb-6">
                    "{testimonials[currentTestimonial].text}"
                  </p>

                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
                        <span className="text-secondary font-bold text-lg">
                          {testimonials[currentTestimonial].name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="font-semibold text-foreground">{testimonials[currentTestimonial].name}</h4>
                          {testimonials[currentTestimonial].verified && (
                            <Badge variant="secondary" className="text-xs">
                              Vérifié
                            </Badge>
                          )}
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {testimonials[currentTestimonial].location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {testimonials[currentTestimonial].date}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-col items-end gap-2">
                      <div className="flex items-center gap-1">
                        {[...Array(testimonials[currentTestimonial].rating)].map((_, i) => (
                          <Star key={i} className="h-4 w-4 fill-secondary text-secondary" />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        Véhicule: {testimonials[currentTestimonial].car}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="rounded-full border-secondary/20 hover:border-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>

          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? "bg-secondary w-8" : "bg-muted-foreground/30"
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="rounded-full border-secondary/20 hover:border-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  )
}
