import { LuxuryHeader } from "@/components/luxury-header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function PolitiqueConfidentialitePage() {
  return (
    <div className="min-h-screen bg-background">
      <LuxuryHeader />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl font-bold text-foreground mb-8">Politique de Confidentialité</h1>

          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Collecte des données</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Nous collectons uniquement les données nécessaires à la fourniture de nos services de location de
                  véhicules, conformément à la loi 09-08 relative à la protection des personnes physiques à l'égard du
                  traitement des données à caractère personnel.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Utilisation des données</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>Vos données personnelles sont utilisées pour :</p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Traiter vos réservations</li>
                  <li>Vous contacter concernant votre location</li>
                  <li>Améliorer nos services</li>
                  <li>Respecter nos obligations légales</li>
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Vos droits</CardTitle>
              </CardHeader>
              <CardContent>
                <p>
                  Vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles. Pour
                  exercer ces droits, contactez-nous à contact@autolux.ma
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
