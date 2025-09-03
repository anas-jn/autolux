import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Phone, Mail, MapPin, Clock } from "lucide-react"

export function ContactSection() {
  return (
    <section id="contact" className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Contactez-nous</h2>
          <p className="text-lg text-muted max-w-2xl mx-auto text-pretty">
            Une question ? Besoin d'aide pour votre réservation ? Notre équipe est là pour vous accompagner.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-primary mb-6">Informations de contact</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                  <MapPin className="h-6 w-6 text-secondary mt-1" />
                  <div>
                    <h4 className="font-medium text-primary">Adresse</h4>
                    <p className="text-slate-500">
                      123 Avenue Mohammed V<br />
                      Casablanca 20000, Maroc
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                  <Phone className="h-6 w-6 text-secondary mt-1" />
                  <div>
                    <h4 className="font-medium text-primary">Téléphone</h4>
                    <p className="text-slate-500">+212 522 123 456</p>
                    <p className="text-slate-500">+212 661 234 567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                  <Mail className="h-6 w-6 text-secondary mt-1" />
                  <div>
                    <h4 className="font-medium text-primary">Email</h4>
                    <p className="text-slate-500">contact@autoloc.ma</p>
                    <p className="text-slate-500">reservation@autoloc.ma</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-lg">
                  <Clock className="h-6 w-6 text-secondary mt-1" />
                  <div>
                    <h4 className="font-medium text-primary">Horaires</h4>
                    <p className="text-slate-500">Lun - Ven: 8h00 - 18h00</p>
                    <p className="text-slate-500">Sam - Dim: 9h00 - 17h00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-card p-6 rounded-lg border">
            <h3 className="text-xl font-semibold text-primary mb-6">Envoyez-nous un message</h3>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Prénom</Label>
                  <Input className="bg-slate-200" id="firstName" placeholder="Votre prénom" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Nom</Label>
                  <Input className="bg-slate-200" id="lastName" placeholder="Votre nom" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input className="bg-slate-200 text-slate-200" id="email" type="email" placeholder="votre@email.com" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Téléphone</Label>
                <Input className="bg-slate-200 text-slate-200" id="phone" type="tel" placeholder="+212 6XX XXX XXX" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Sujet</Label>
                <Input className="bg-slate-200" id="subject" placeholder="Objet de votre message" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Votre message..." className="min-h-[120px] bg-slate-200" />
              </div>

              <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Envoyer le message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
