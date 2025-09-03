"use client"

import type React from "react"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calendar, User, Phone } from "lucide-react"

interface Car {
  id: string
  name: string
  category: string
  price: number
  image: string
}

interface ReservationFormProps {
  car: Car | null
  isOpen: boolean
  onClose: () => void
  onConfirm: (reservationData: ReservationData) => void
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

export function ReservationForm({ car, isOpen, onClose, onConfirm }: ReservationFormProps) {
  const [formData, setFormData] = useState({
    pickupDate: "",
    returnDate: "",
    customerName: "",
    customerPhone: "",
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  if (!car) return null

  const calculateDays = (pickup: string, returnDate: string) => {
    if (!pickup || !returnDate) return 0
    const pickupDate = new Date(pickup)
    const returnDateObj = new Date(returnDate)
    const diffTime = returnDateObj.getTime() - pickupDate.getTime()
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays > 0 ? diffDays : 0
  }

  const totalDays = calculateDays(formData.pickupDate, formData.returnDate)
  const totalPrice = totalDays * car.price

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.pickupDate) {
      newErrors.pickupDate = "La date de prise en charge est requise"
    }

    if (!formData.returnDate) {
      newErrors.returnDate = "La date de retour est requise"
    }

    if (formData.pickupDate && formData.returnDate) {
      const pickup = new Date(formData.pickupDate)
      const returnDate = new Date(formData.returnDate)
      const today = new Date()
      today.setHours(0, 0, 0, 0)

      if (pickup < today) {
        newErrors.pickupDate = "La date de prise en charge ne peut pas être dans le passé"
      }

      if (returnDate <= pickup) {
        newErrors.returnDate = "La date de retour doit être après la date de prise en charge"
      }
    }

    if (!formData.customerName.trim()) {
      newErrors.customerName = "Le nom est requis"
    }

    if (!formData.customerPhone.trim()) {
      newErrors.customerPhone = "Le numéro de téléphone est requis"
    } else if (!/^[+]?[\d\s-()]{8,}$/.test(formData.customerPhone.trim())) {
      newErrors.customerPhone = "Numéro de téléphone invalide"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validateForm()) {
      const reservationData: ReservationData = {
        car,
        pickupDate: formData.pickupDate,
        returnDate: formData.returnDate,
        customerName: formData.customerName.trim(),
        customerPhone: formData.customerPhone.trim(),
        totalDays,
        totalPrice,
      }

      onConfirm(reservationData)
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const handleClose = () => {
    setFormData({
      pickupDate: "",
      returnDate: "",
      customerName: "",
      customerPhone: "",
    })
    setErrors({})
    onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-primary flex items-center gap-2">
            <img src={car.image || "/placeholder.svg"} alt={car.name} className="w-5 h-5 object-cover rounded" />
            Réserver {car.name}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Car Summary */}
          <div className="p-4 bg-card rounded-lg border">
            <div className="flex items-center gap-3">
              <img src={car.image || "/placeholder.svg"} alt={car.name} className="w-16 h-12 object-cover rounded" />
              <div>
                <h3 className="font-semibold text-primary">{car.name}</h3>
                <p className="text-sm text-muted">{car.category}</p>
                <p className="text-sm font-medium text-secondary">{car.price}€/jour</p>
              </div>
            </div>
          </div>

          {/* Date Fields */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="pickupDate" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Prise en charge
              </Label>
              <Input
                id="pickupDate"
                type="date"
                value={formData.pickupDate}
                onChange={(e) => handleInputChange("pickupDate", e.target.value)}
                className={errors.pickupDate ? "border-destructive" : ""}
              />
              {errors.pickupDate && <p className="text-xs text-destructive">{errors.pickupDate}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="returnDate" className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                Retour
              </Label>
              <Input
                id="returnDate"
                type="date"
                value={formData.returnDate}
                onChange={(e) => handleInputChange("returnDate", e.target.value)}
                className={errors.returnDate ? "border-destructive" : ""}
              />
              {errors.returnDate && <p className="text-xs text-destructive">{errors.returnDate}</p>}
            </div>
          </div>

          {/* Customer Information */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="customerName" className="flex items-center gap-2">
                <User className="h-4 w-4" />
                Nom complet
              </Label>
              <Input
                id="customerName"
                type="text"
                placeholder="Votre nom complet"
                value={formData.customerName}
                onChange={(e) => handleInputChange("customerName", e.target.value)}
                className={errors.customerName ? "border-destructive" : ""}
              />
              {errors.customerName && <p className="text-xs text-destructive">{errors.customerName}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="customerPhone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                Numéro de téléphone
              </Label>
              <Input
                id="customerPhone"
                type="tel"
                placeholder="+212 6XX XXX XXX"
                value={formData.customerPhone}
                onChange={(e) => handleInputChange("customerPhone", e.target.value)}
                className={errors.customerPhone ? "border-destructive" : ""}
              />
              {errors.customerPhone && <p className="text-xs text-destructive">{errors.customerPhone}</p>}
            </div>
          </div>

          {/* Price Summary */}
          {totalDays > 0 && (
            <div className="p-4 bg-secondary/10 rounded-lg border">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-muted">Durée:</span>
                <span className="font-medium">
                  {totalDays} jour{totalDays > 1 ? "s" : ""}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-muted">Prix total:</span>
                <span className="text-lg font-bold text-secondary">{totalPrice}€</span>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              className="flex-1 border-border hover:bg-card bg-transparent"
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="flex-1 bg-secondary hover:bg-secondary/90 text-secondary-foreground"
              disabled={totalDays === 0}
            >
              Confirmer la réservation
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
