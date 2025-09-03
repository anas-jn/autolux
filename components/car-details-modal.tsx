"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Users, Fuel, Settings, Snowflake, Play, ChevronLeft, ChevronRight, Star, Shield, Award } from "lucide-react"
import { useState } from "react"

interface CarDetails {
  id: string
  name: string
  category: string
  price: number
  image: string
  passengers: number
  transmission: string
  fuel: string
  available: boolean
}

interface CarDetailsModalProps {
  car: CarDetails | null
  isOpen: boolean
  onClose: () => void
  onReserve: (car: CarDetails) => void
}

// Extended car details for modal display
const getCarDetails = (car: CarDetails) => {
  const baseDetails = {
    description: "",
    features: [] as string[],
    specifications: {
      year: "2023",
      doors: "4",
      luggage: "2 valises",
      airConditioning: true,
      gps: true,
    },
  }

  switch (car.category) {
    case "Citadine":
      return {
        ...baseDetails,
        description:
          "Véhicule urbain par excellence, cette citadine combine économie de carburant et facilité de stationnement. Dotée d'une direction précise et d'une excellente visibilité, elle vous accompagne dans tous vos déplacements quotidiens avec style et efficacité. Son habitacle optimisé offre un confort surprenant pour sa catégorie, tandis que sa consommation réduite préserve votre budget.",
        features: [
          "Climatisation automatique",
          "Direction assistée électrique",
          "Vitres électriques avant/arrière",
          "Radio Bluetooth avec commandes au volant",
          "Airbags frontaux et latéraux",
          "Système Start&Stop",
        ],
      }
    case "SUV":
      return {
        ...baseDetails,
        description:
          "SUV polyvalent et spacieux, conçu pour les familles actives et les aventuriers urbains. Sa position de conduite surélevée offre une excellente visibilité, tandis que son habitacle modulable s'adapte à tous vos besoins. Que ce soit pour un week-end en famille ou des trajets professionnels, ce véhicule combine robustesse, confort et technologies modernes pour une expérience de conduite exceptionnelle.",
        features: [
          "Climatisation bi-zone automatique",
          "GPS avec écran tactile 8 pouces",
          "Caméra de recul avec radar",
          "Sièges chauffants avant",
          "Toit ouvrant panoramique",
          "Configuration 7 places modulables",
          "Barres de toit intégrées",
        ],
        specifications: {
          ...baseDetails.specifications,
          luggage: "4 valises + bagages à main",
          doors: "5",
        },
      }
    case "Luxe":
      return {
        ...baseDetails,
        description:
          "Véhicule d'exception alliant raffinement, performance et technologies de pointe. Chaque détail a été pensé pour offrir une expérience de conduite premium : sellerie cuir véritable, finitions bois noble, système audio haute-fidélité et assistance à la conduite avancée. Parfait pour les occasions spéciales, les rendez-vous d'affaires ou simplement pour s'offrir le luxe d'un transport d'excellence.",
        features: [
          "Climatisation automatique 4 zones",
          "GPS premium avec services connectés",
          "Sièges cuir chauffants et ventilés avec massage",
          "Système audio premium Harman Kardon",
          "Régulateur de vitesse adaptatif",
          "Éclairage LED adaptatif",
          "Accès et démarrage mains libres",
          "Aide au stationnement automatique",
        ],
        specifications: {
          ...baseDetails.specifications,
          luggage: "3 valises + bagages cabine",
          year: "2024",
        },
      }
    default:
      return baseDetails
  }
}

export function CarDetailsModal({ car, isOpen, onClose, onReserve }: CarDetailsModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  if (!car) return null

  const details = getCarDetails(car)

  const carImages = [
    car.image,
    `/gallery-${car.id}-interior.jpg`,
    `/gallery-${car.id}-engine.jpg`,
    `/gallery-${car.id}-trunk.jpg`,
  ]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % carImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + carImages.length) % carImages.length)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-3xl font-bold text-primary flex items-center gap-3">
            {car.name}
            <Badge variant="secondary" className="text-sm px-3 py-1">
              <Award className="h-4 w-4 mr-1" />
              Premium
            </Badge>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Enhanced Image Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-video overflow-hidden rounded-xl shadow-lg">
              <img
                src={carImages[currentImageIndex] || "/placeholder.svg"}
                alt={`${car.name} - Image ${currentImageIndex + 1}`}
                className="w-full h-full object-cover"
              />

              <button
                onClick={prevImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-3 py-1 rounded-full text-sm">
                {currentImageIndex + 1} / {carImages.length}
              </div>
            </div>

            <div className="relative aspect-video bg-gradient-to-br from-secondary/10 to-secondary/5 rounded-xl overflow-hidden border-2 border-dashed border-secondary/30 flex items-center justify-center group cursor-pointer hover:border-secondary/60 transition-all">
              <div className="text-center">
                <div className="bg-secondary/20 p-4 rounded-full mb-4 group-hover:bg-secondary/30 transition-all">
                  <Play className="h-8 w-8 text-secondary" />
                </div>
                <h4 className="font-semibold text-foreground mb-2">Visite Virtuelle 360°</h4>
                <p className="text-sm text-muted-foreground">Découvrez l'intérieur et l'extérieur en détail</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-card to-card/50 rounded-xl border border-border/50">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Users className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Passagers</p>
                  <p className="font-bold text-lg">{car.passengers}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-card to-card/50 rounded-xl border border-border/50">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Settings className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Transmission</p>
                  <p className="font-bold text-lg">{car.transmission}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-card to-card/50 rounded-xl border border-border/50">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Fuel className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Carburant</p>
                  <p className="font-bold text-lg">{car.fuel}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-card to-card/50 rounded-xl border border-border/50">
                <div className="p-2 bg-secondary/10 rounded-lg">
                  <Snowflake className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-xs text-muted-foreground uppercase tracking-wide">Catégorie</p>
                  <p className="font-bold text-lg">{car.category}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Car Details */}
          <div className="space-y-8">
            <div className="flex items-center justify-between p-6 bg-gradient-to-r from-secondary/5 to-secondary/10 rounded-xl border border-secondary/20">
              <div className="flex items-center gap-3">
                <Badge variant={car.available ? "default" : "secondary"} className="text-sm px-4 py-2">
                  {car.available ? (
                    <>
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
                      Disponible aujourd'hui
                    </>
                  ) : (
                    "Indisponible"
                  )}
                </Badge>
                {car.available && (
                  <Badge variant="outline" className="text-xs border-secondary text-secondary">
                    <Shield className="h-3 w-3 mr-1" />
                    Assurance incluse
                  </Badge>
                )}
              </div>
              <div className="text-right">
                <span className="text-4xl font-bold text-secondary">{car.price}€</span>
                <span className="text-muted-foreground">/jour</span>
                <p className="text-xs text-muted-foreground">À partir de 3 jours: -15%</p>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="text-lg font-semibold text-primary mb-2">Description</h3>
              <p className="text-muted text-pretty">{details.description}</p>
            </div>

            {/* Specifications */}
            <div>
              <h3 className="text-lg font-semibold text-primary mb-3">Spécifications</h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Année:</span>
                  <span className="font-medium">{details.specifications.year}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Portes:</span>
                  <span className="font-medium">{details.specifications.doors}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Bagages:</span>
                  <span className="font-medium">{details.specifications.luggage}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Climatisation:</span>
                  <span className="font-medium">{details.specifications.airConditioning ? "Oui" : "Non"}</span>
                </div>
              </div>
            </div>

            <div className="bg-card/50 p-6 rounded-xl border border-border/50">
              <h3 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
                <Star className="h-5 w-5 text-secondary" />
                Équipements Premium Inclus
              </h3>
              <div className="grid grid-cols-1 gap-3">
                {details.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-background/50 rounded-lg">
                    <div className="w-2 h-2 bg-secondary rounded-full"></div>
                    <span className="text-sm font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <Button
                onClick={() => onReserve(car)}
                disabled={!car.available}
                className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground py-4 text-lg font-semibold rounded-xl transition-all hover:scale-105 shadow-lg"
              >
                {car.available ? (
                  <>
                    <Award className="h-5 w-5 mr-2" />
                    Réserver maintenant
                  </>
                ) : (
                  "Indisponible"
                )}
              </Button>
              <Button
                variant="outline"
                onClick={onClose}
                className="border-border hover:bg-card bg-transparent py-4 px-6 rounded-xl"
              >
                Fermer
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
