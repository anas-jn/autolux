import { MotorcycleListing } from "@/components/motorcycle-listing"

export default function MotorcyclesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative bg-gradient-to-br from-background via-background/95 to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-primary mb-6 text-balance">Collection Motos Premium</h1>
            <p className="text-xl text-muted-foreground mb-8 text-pretty">
              Découvrez notre gamme exclusive de motos et scooters haut de gamme. De la sportive pure au scooter urbain,
              trouvez le deux-roues parfait pour vos aventures marocaines.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                Équipements de sécurité inclus
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                Formation rapide disponible
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-accent rounded-full"></span>
                Assurance spécialisée
              </span>
            </div>
          </div>
        </div>
      </div>
      <MotorcycleListing />
    </div>
  )
}
