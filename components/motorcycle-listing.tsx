"use client"

import { useState, useMemo } from "react"
import { CarCard } from "./car-card"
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

const motorcycles: Car[] = [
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

export function MotorcycleListing() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null)
  const [activeFilter, setActiveFilter] = useState<string>("all")
  const [engineFilter, setEngineFilter] = useState<string>("all")
  const [licenseFilter, setLicenseFilter] = useState<string>("all")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isReservationFormOpen, setIsReservationFormOpen] = useState(false)
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false)
  const [reservationData, setReservationData] = useState<ReservationData | null>(null)

  const { filteredCars, carCounts } = useMemo(() => {
    let filtered = motorcycles

    if (activeFilter !== "all") {
      filtered = filtered.filter((vehicle) => vehicle.category === activeFilter)
    }

    if (engineFilter !== "all") {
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

    if (licenseFilter !== "all") {
      filtered = filtered.filter((vehicle) => vehicle.license === licenseFilter)
    }

    const counts = motorcycles.reduce(
      (acc, vehicle) => {
        acc[vehicle.category] = (acc[vehicle.category] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    counts.total = motorcycles.length

    return { filteredCars: filtered, carCounts: counts }
  }, [activeFilter, engineFilter, licenseFilter])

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

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-card">
      <div className="container mx-auto">
        <MotorcycleFilter
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          carCounts={carCounts}
          engineFilter={engineFilter}
          onEngineFilterChange={setEngineFilter}
          licenseFilter={licenseFilter}
          onLicenseFilterChange={setLicenseFilter}
        />

        {filteredCars.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCars.map((car) => (
              <CarCard key={car.id} car={car} onViewDetails={handleViewDetails} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg text-muted mb-4">Aucune moto trouvée avec ces critères.</p>
            <Button
              variant="outline"
              onClick={() => {
                setActiveFilter("all")
                setEngineFilter("all")
                setLicenseFilter("all")
              }}
            >
              Réinitialiser les filtres
            </Button>
          </div>
        )}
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
