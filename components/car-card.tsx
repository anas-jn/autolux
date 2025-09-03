"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Fuel, Settings } from "lucide-react"

interface Car {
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

interface CarCardProps {
  car: Car
  onViewDetails: (car: Car) => void
}

export function CarCard({ car, onViewDetails }: CarCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
      <div className="aspect-video overflow-hidden">
        <img
          src={car.image || "/placeholder.svg"}
          alt={car.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-lg font-semibold text-primary group-hover:text-secondary transition-colors">
            {car.name}
          </h3>
          <Badge variant={car.available ? "default" : "secondary"} className="text-xs">
            {car.available ? "Disponible" : "Indisponible"}
          </Badge>
        </div>

        <p className="text-sm mb-4 text-slate-400">{car.category}</p>

        <div className="flex items-center gap-4 mb-4 text-sm text-slate-500">
          <div className="flex items-center gap-1">
            <Users className="h-4 w-4" />
            <span>{car.passengers}</span>
          </div>
          <div className="flex items-center gap-1">
            <Settings className="h-4 w-4" />
            <span>{car.transmission}</span>
          </div>
          <div className="flex items-center gap-1">
            <Fuel className="h-4 w-4" />
            <span>{car.fuel}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-secondary">{car.price}€</span>
            <span className="text-sm text-muted">/jour</span>
          </div>
          <Button
            onClick={() => onViewDetails(car)}
            disabled={!car.available}
            className="bg-secondary hover:bg-secondary/90 text-secondary-foreground"
          >
            Voir détails
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
