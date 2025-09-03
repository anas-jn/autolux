import { LuxuryHeader } from "@/components/luxury-header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function MentionsLegalesPage() {
  return (
    <div className="min-h-screen bg-background">
      <LuxuryHeader />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Mentions Légales</h1>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Informations sur l'entreprise</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  <strong>Raison sociale :</strong> AutoLux.ma SARL
                </p>
                <p>
                  <strong>Adresse :</strong> 123 Avenue Mohammed V, Casablanca 20000, Maroc
                </p>
                <p>
                  <strong>Téléphone :</strong> +212 522 123 456
                </p>
                <p>
                  <strong>Email :</strong> contact@autolux.ma
                </p>
                <p>
                  <strong>Registre de commerce :</strong> RC 123456
                </p>
                <p>
                  <strong>Patente :</strong> 12345678
                </p>
                <p>
                  <strong>ICE :</strong> 001234567890123
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Hébergement du site</CardTitle>
              </CardHeader>
              <CardContent>
                <p>Ce site est hébergé par Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, États-Unis</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Propriété intellectuelle</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  L'ensemble de ce site relève de la législation marocaine et internationale sur le droit d'auteur et la
                  propriété intellectuelle. Tous les droits de reproduction sont réservés.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
