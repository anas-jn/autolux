"use client"

import { useState, useMemo } from "react"
import { CarCard } from "./car-card"
import { CarFilter } from "./car-filter"
import { MotorcycleFilter } from "./motorcycle-filter"
import { CarDetailsModal } from "./car-details-modal"
import { ReservationForm } from "./reservation-form"
import { ReservationConfirmation } from "./reservation-confirmation"
import { Button } from "@/components/ui/button"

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
  type: "car" | "motorcycle"
  engineSize?: string
  license?: string
}

interface ReservationData {
  car: Car
  pickupDate: string
  returnDate: string
  customerName: string
  customerPhone: string
  totalDays: number
  totalPrice: number
}

const sampleVehicles: Car[] = [
  {
    id: "1",
    name: "Dacia Logan",
    category: "Citadine",
    price: 25,
    image: "/dacia-logan-white-car.jpg",
    passengers: 5,
    transmission: "Manuelle",
    fuel: "Essence",
    available: true,
    type: "car",
  },
  {
    id: "2",
    name: "Renault Clio",
    category: "Citadine",
    price: 30,
    image: "/renault-clio-blue-car.jpg",
    passengers: 5,
    transmission: "Automatique",
    fuel: "Essence",
    available: true,
    type: "car",
  },
  {
    id: "3",
    name: "Peugeot 3008",
    category: "SUV",
    price: 45,
    image: "/peugeot-3008-suv-silver-car.jpg",
    passengers: 7,
    transmission: "Automatique",
    fuel: "Diesel",
    available: true,
    type: "car",
  },
  {
    id: "4",
    name: "Mercedes Classe C",
    category: "Luxe",
    price: 80,
    image: "/mercedes-c-class-luxury-black-car.jpg",
    passengers: 5,
    transmission: "Automatique",
    fuel: "Essence",
    available: false,
    type: "car",
  },
  {
    id: "5",
    name: "Toyota RAV4",
    category: "SUV",
    price: 50,
    image: "/toyota-rav4-suv-red-car.jpg",
    passengers: 5,
    transmission: "Automatique",
    fuel: "Hybride",
    available: true,
    type: "car",
  },
  {
    id: "6",
    name: "BMW Série 3",
    category: "Luxe",
    price: 75,
    image: "/bmw-3-series-luxury-white-car.jpg",
    passengers: 5,
    transmission: "Automatique",
    fuel: "Diesel",
    available: true,
    type: "car",
  },
  {
    id: "m1",
    name: "Yamaha MT-07",
    category: "Moto Sportive",
    price: 35,
    image: "/yamaha-mt07-blue-motorcycle.jpg",
    passengers: 2,
    transmission: "Manuelle",
    fuel: "Essence",
    available: true,
    type: "motorcycle",
    engineSize: "689cc",
    license: "Permis A2",
  },
  {
    id: "m2",
    name: "Honda CB650R",
    category: "Moto Sportive",
    price: 40,
    image: "/honda-cb650r-red-motorcycle.jpg",
    passengers: 2,
    transmission: "Manuelle",
    fuel: "Essence",
    available: true,
    type: "motorcycle",
    engineSize: "649cc",
    license: "Permis A",
  },
  {
    id: "m3",
    name: "BMW R1250GS",
    category: "Moto Aventure",
    price: 60,
    image: "/bmw-r1250gs-white-motorcycle.jpg",
    passengers: 2,
    transmission: "Manuelle",
    fuel: "Essence",
    available: true,
    type: "motorcycle",
    engineSize: "1254cc",
    license: "Permis A",
  },
  {
    id: "m4",
    name: "Vespa Primavera 150",
    category: "Scooter",
    price: 20,
    image: "/vespa-primavera-mint-scooter.jpg",
    passengers: 2,
    transmission: "Automatique",
    fuel: "Essence",
    available: true,
    type: "motorcycle",
    engineSize: "150cc",
    license: "Permis A1",
  },
  {
    id: "m5",
    name: "Kawasaki Ninja 400",
    category: "Moto Sportive",
    price: 45,
    image: "/kawasaki-ninja400-green-motorcycle.jpg",
    passengers: 2,
    transmission: "Manuelle",
    fuel: "Essence",
    available: true,
    type: "motorcycle",
    engineSize: "399cc",
    license: "Permis A2",
  },
  {
    id: "m6",
    name: "Ducati Monster 821",
    category: "Moto Sportive",
    price: 55,
    image: "/red-ducati-monster-motorcycle.jpg",
    passengers: 2,
    transmission: "Manuelle",
    fuel: "Essence",
    available: true,
    type: "motorcycle",
    engineSize: "821cc",
    license: "Permis A",
  },
  {
    id: "m7",
    name: "Honda PCX 125",
    category: "Scooter",
    price: 18,
    image: "/white-honda-pcx-scooter.jpg",
    passengers: 2,
    transmission: "Automatique",
    fuel: "Essence",
    available: true,
    type: "motorcycle",
    engineSize: "125cc",
    license: "Permis A1",
  },
]

export function CarListing() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)
  const [activeFilter, setActiveFilter] = useState<string>("all")
  const [vehicleType, setVehicleType] = useState<"all" | "car" | "motorcycle">("all")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isReservationFormOpen, setIsReservationFormOpen] = useState(false)
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)
  const [reservationData, setReservationData] = useState<ReservationData | null>(null)
  const [engineFilter, setEngineFilter] = useState<string>("all")
  const [licenseFilter, setLicenseFilter] = useState<string>("all")

  const { filteredCars, carCounts } = useMemo(() => {
    let filtered = sampleVehicles

    if (vehicleType !== "all") {
      filtered = filtered.filter((vehicle) => vehicle.type === vehicleType)
    }

    if (activeFilter !== "all") {
      filtered = filtered.filter((vehicle) => vehicle.category === activeFilter)
    }

    if (engineFilter !== "all" && vehicleType === "motorcycle") {
      filtered = filtered.filter((vehicle) => {
        if (!vehicle.engineSize) return false
        const size = Number.parseInt(vehicle.engineSize)
        switch (engineFilter) {
          case "125cc":
            return size <= 125
          case "300-600cc":
            return size > 125 && size <= 600
          case "600cc+":
            return size > 600
          default:
            return true
        }
      })
    }

    if (licenseFilter !== "all" && vehicleType === "motorcycle") {
      filtered = filtered.filter((vehicle) => vehicle.license === licenseFilter)
    }

    const currentTypeVehicles =
      vehicleType === "all" ? sampleVehicles : sampleVehicles.filter((v) => v.type === vehicleType)

    const counts = currentTypeVehicles.reduce(
      (acc, vehicle) => {
        acc[vehicle.category] = (acc[vehicle.category] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    counts.total = currentTypeVehicles.length

    return { filteredCars: filtered, carCounts: counts }
  }, [activeFilter, vehicleType, engineFilter, licenseFilter])

  const handleViewDetails = (car: Car) => {
    setSelectedCar(car)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedCar(null)
  }

  const handleReserve = (car: Car) => {
    setSelectedCar(car)
    setIsModalOpen(false)
    setIsReservationFormOpen(true)
  }

  const handleCloseReservationForm = () => {
    setIsReservationFormOpen(false)
    setSelectedCar(null)
  }

  const handleConfirmReservation = (data: ReservationData) => {
    setReservationData(data)
    setIsReservationFormOpen(false)
    setIsConfirmationOpen(true)
  }

  const handleCloseConfirmation = () => {
    setIsConfirmationOpen(false)
    setReservationData(null)
    setSelectedCar(null)
  }

  const handleFilterChange = (filter: string) => {
    setActiveFilter(filter)
  }

  const handleVehicleTypeChange = (type: "all" | "car" | "motorcycle") => {
    setVehicleType(type)
    setActiveFilter("all")
    setEngineFilter("all")
    setLicenseFilter("all")
  }

  return (
    <section id="nos-voitures" className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            {vehicleType === "motorcycle"
              ? "Nos motos disponibles"
              : vehicleType === "car"
                ? "Nos voitures disponibles"
                : "Notre flotte disponible"}
          </h2>
          <p className="text-lg max-w-2xl mx-auto text-pretty text-slate-500">
            {vehicleType === "motorcycle"
              ? "Découvrez notre collection de motos et scooters premium pour une expérience de conduite unique. Parfaites pour explorer les routes sinueuses du Maroc avec style et agilité."
              : vehicleType === "car"
                ? "Explorez notre flotte exceptionnelle de véhicules premium, rigoureusement sélectionnés et parfaitement entretenus. Chaque voiture est inspectée avant chaque location pour vous garantir sécurité, confort et performance optimale."
                : "Explorez notre flotte complète de véhicules premium - voitures et motos - rigoureusement sélectionnés pour tous vos besoins de déplacement au Maroc."}
          </p>
        </div>

        <div className="flex justify-center mb-8">
          <div className="inline-flex rounded-lg border border-border bg-background p-1">
            <button
              onClick={() => handleVehicleTypeChange("all")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                vehicleType === "all"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Tous les véhicules
            </button>
            <button
              onClick={() => handleVehicleTypeChange("car")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                vehicleType === "car"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Voitures
            </button>
            <button
              onClick={() => handleVehicleTypeChange("motorcycle")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                vehicleType === "motorcycle"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Motos
            </button>
          </div>
        </div>

        {vehicleType === "motorcycle" ? (
          <MotorcycleFilter
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
            carCounts={carCounts}
            engineFilter={engineFilter}
            onEngineFilterChange={setEngineFilter}
            licenseFilter={licenseFilter}
            onLicenseFilterChange={setLicenseFilter}
          />
        ) : (
          <CarFilter activeFilter={activeFilter} onFilterChange={handleFilterChange} carCounts={carCounts} />
        )}

        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} onViewDetails={handleViewDetails} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted mb-4">
              Aucun{" "}
              {vehicleType === "motorcycle" ? "véhicule deux-roues" : vehicleType === "car" ? "véhicule" : "véhicule"}{" "}
              trouvé dans cette catégorie.
            </p>
            <Button
              variant="outline"
              onClick={() => setActiveFilter("all")}
              className="border-border hover:bg-secondary hover:text-secondary-foreground"
            >
              Voir tous les{" "}
              {vehicleType === "motorcycle" ? "deux-roues" : vehicleType === "car" ? "voitures" : "véhicules"}
            </Button>
          </div>
        )}

        <div className="text-center mt-12">
          <p className="mb-4 text-slate-500">Vous ne trouvez pas le véhicule idéal pour vos besoins spécifiques ?</p>
          <button className="border border-border hover:bg-secondary hover:text-secondary-foreground text-foreground px-6 py-2 rounded-lg font-medium transition-colors">
            Contactez nos experts
          </button>
        </div>
      </div>

      <CarDetailsModal car={selectedCar} isOpen={isModalOpen} onClose={handleCloseModal} onReserve={handleReserve} />

      <ReservationForm
        car={selectedCar}
        isOpen={isReservationFormOpen}
        onClose={handleCloseReservationForm}
        onConfirm={handleConfirmReservation}
      />

      <ReservationConfirmation
        reservation={reservationData}
        isOpen={isConfirmationOpen}
        onClose={handleCloseConfirmation}
      />
    </section>
  )
}
