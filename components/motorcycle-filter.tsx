"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Bike, Zap, Shield, MapPin } from "lucide-react"

interface MotorcycleFilterProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
  carCounts: Record<string, number>
  engineFilter: string
  onEngineFilterChange: (filter: string) => void
  licenseFilter: string
  onLicenseFilterChange: (filter: string) => void
}

export function MotorcycleFilter({
  activeFilter,
  onFilterChange,
  carCounts,
  engineFilter,
  onEngineFilterChange,
  licenseFilter,
  onLicenseFilterChange,
}: MotorcycleFilterProps) {
  const categories = [
    { id: "all", name: "Toutes", icon: Bike },
    { id: "Moto Sportive", name: "Sportives", icon: Zap },
    { id: "Moto Aventure", name: "Aventure", icon: MapPin },
    { id: "Scooter", name: "Scooters", icon: Shield },
  ]

  const engineSizes = [
    { id: "all", name: "Toutes cylindrées" },
    { id: "125cc", name: "125cc" },
    { id: "300-600cc", name: "300-600cc" },
    { id: "600cc+", name: "600cc+" },
  ]

  const licenseTypes = [
    { id: "all", name: "Tous permis" },
    { id: "Permis A1", name: "Permis A1" },
    { id: "Permis A2", name: "Permis A2" },
    { id: "Permis A", name: "Permis A" },
  ]

  return (
    <div className="space-y-6 mb-8">
      {/* Category Filters */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Type de moto</h3>
        <div className="flex flex-wrap gap-3">
          {categories.map((category) => {
            const Icon = category.icon
            const count = category.id === "all" ? carCounts.total : carCounts[category.id] || 0
            return (
              <Button
                key={category.id}
                variant={activeFilter === category.id ? "default" : "outline"}
                onClick={() => onFilterChange(category.id)}
                className="flex items-center gap-2 h-auto py-3 px-4"
              >
                <Icon className="h-4 w-4" />
                <span>{category.name}</span>
                <Badge variant="secondary" className="ml-1 text-xs">
                  {count}
                </Badge>
              </Button>
            )
          })}
        </div>
      </div>

      {/* Engine Size Filters */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Cylindrée</h3>
        <div className="flex flex-wrap gap-2">
          {engineSizes.map((engine) => (
            <Button
              key={engine.id}
              variant={engineFilter === engine.id ? "default" : "outline"}
              size="sm"
              onClick={() => onEngineFilterChange(engine.id)}
            >
              {engine.name}
            </Button>
          ))}
        </div>
      </div>

      {/* License Filters */}
      <div>
        <h3 className="text-sm font-medium text-foreground mb-3">Permis requis</h3>
        <div className="flex flex-wrap gap-2">
          {licenseTypes.map((license) => (
            <Button
              key={license.id}
              variant={licenseFilter === license.id ? "default" : "outline"}
              size="sm"
              onClick={() => onLicenseFilterChange(license.id)}
            >
              {license.name}
            </Button>
          ))}
        </div>
      </div>
    </div>
  )
}
