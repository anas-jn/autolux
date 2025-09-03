"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { CheckCircle, Calendar, User, Phone } from "lucide-react"

interface ReservationData {
  car: {
    id: string
    name: string
    category: string
    price: number
    image: string
  }
  pickupDate: string
  returnDate: string
  customerName: string
  customerPhone: string
  totalDays: number
  totalPrice: number
}

interface ReservationConfirmationProps {
  reservation: ReservationData | null
  isOpen: boolean
  onClose: () => void
}

export function ReservationConfirmation({ reservation, isOpen, onClose }: ReservationConfirmationProps) {
  if (!reservation) return null

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const reservationId = `AL${Date.now().toString().slice(-6)}`

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-primary flex items-center gap-2">
            <CheckCircle className="h-6 w-6 text-green-500" />
            Réservation confirmée
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Success Message */}
          <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-green-800 font-medium">Votre réservation a été confirmée avec succès !</p>
            <p className="text-sm text-green-600 mt-1">
              Numéro de réservation: <span className="font-mono font-bold">{reservationId}</span>
            </p>
          </div>

          {/* Car Information */}
          <div className="p-4 bg-card rounded-lg border">
            <div className="flex items-center gap-3 mb-3">
              <img
                src={reservation.car.image || "/placeholder.svg"}
                alt={reservation.car.name}
                className="w-16 h-12 object-cover rounded"
              />
              <div>
                <h3 className="font-semibold text-primary">{reservation.car.name}</h3>
                <p className="text-sm text-muted">{reservation.car.category}</p>
              </div>
            </div>
          </div>

          {/* Reservation Details */}
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-card rounded-lg">
              <Calendar className="h-5 w-5 text-secondary" />
              <div className="flex-1">
                <p className="text-sm text-muted">Prise en charge</p>
                <p className="font-medium">{formatDate(reservation.pickupDate)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-card rounded-lg">
              <Calendar className="h-5 w-5 text-secondary" />
              <div className="flex-1">
                <p className="text-sm text-muted">Retour</p>
                <p className="font-medium">{formatDate(reservation.returnDate)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-card rounded-lg">
              <User className="h-5 w-5 text-secondary" />
              <div className="flex-1">
                <p className="text-sm text-muted">Client</p>
                <p className="font-medium">{reservation.customerName}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-card rounded-lg">
              <Phone className="h-5 w-5 text-secondary" />
              <div className="flex-1">
                <p className="text-sm text-muted">Téléphone</p>
                <p className="font-medium">{reservation.customerPhone}</p>
              </div>
            </div>
          </div>

          {/* Price Summary */}
          <div className="p-4 bg-secondary/10 rounded-lg border">
            <div className="flex justify-between items-center mb-2">
              <span className="text-muted">Durée:</span>
              <span className="font-medium">
                {reservation.totalDays} jour{reservation.totalDays > 1 ? "s" : ""}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-muted">Prix total:</span>
              <span className="text-xl font-bold text-secondary">{reservation.totalPrice}€</span>
            </div>
          </div>

          {/* Next Steps */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-blue-800 mb-2">Prochaines étapes:</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• Nous vous contacterons sous 24h pour confirmer</li>
              <li>• Apportez votre permis de conduire et une pièce d'identité</li>
              <li>• Rendez-vous à notre agence le jour de la prise en charge</li>
            </ul>
          </div>

          {/* Action Button */}
          <Button onClick={onClose} className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
            Fermer
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
