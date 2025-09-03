"use client"

import { Button } from "@/components/ui/button"
import { Car, Truck, Crown, Grid3X3 } from "lucide-react"

interface CarFilterProps {
  activeFilter: string
  onFilterChange: (filter: string) => void
  carCounts: Record<string, number>
}

const filterOptions = [
  { id: "all", label: "Toutes", icon: Grid3X3 },
  { id: "Citadine", label: "Citadines", icon: Car },
  { id: "SUV", label: "SUV", icon: Truck },
  { id: "Luxe", label: "Luxe", icon: Crown },
]

export function CarFilter({ activeFilter, onFilterChange, carCounts }: CarFilterProps) {
  return (
    <div className="flex flex-wrap justify-center gap-2 mb-8">
      {filterOptions.map((option) => {
        const Icon = option.icon
        const count = option.id === "all" ? carCounts.total : carCounts[option.id] || 0
        const isActive = activeFilter === option.id

        return (
          <Button
            key={option.id}
            variant={isActive ? "default" : "outline"}
            onClick={() => onFilterChange(option.id)}
            className={`flex items-center gap-2 px-4 py-2 transition-all duration-200 ${
              isActive
                ? "bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-lg"
                : "border-border hover:bg-card hover:text-foreground hover:shadow-md"
            }`}
          >
            <Icon className="h-4 w-4" />
            <span className="font-medium">{option.label}</span>
            <span
              className={`text-xs px-2 py-1 rounded-full font-semibold ${
                isActive ? "bg-secondary-foreground/20 text-secondary-foreground" : "bg-muted text-foreground/80"
              }`}
            >
              {count}
            </span>
          </Button>
        )
      })}
    </div>
  )
}
