import { Car, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Car className="h-8 w-8 text-secondary" />
              <span className="text-xl font-bold">AutoLoc.ma</span>
            </div>
            <p className="text-sm text-primary-foreground/80 text-pretty">
              Votre partenaire de confiance pour la location de voitures au Maroc. Des véhicules modernes et un service
              de qualité depuis 2020.
            </p>
            <div className="flex space-x-4">
              <a
                href="#"
                className="text-primary-foreground/60 hover:text-secondary transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/60 hover:text-secondary transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="#"
                className="text-primary-foreground/60 hover:text-secondary transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Navigation</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#accueil" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Accueil
                </a>
              </li>
              <li>
                <a href="#nos-voitures" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Nos voitures
                </a>
              </li>
              <li>
                <a href="#reserver" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Reserver
                </a>
              </li>
              <li>
                <a href="#contact" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Nos services</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/services/courte-duree"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Location courte durée
                </a>
              </li>
              <li>
                <a
                  href="/services/longue-duree"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Location longue durée
                </a>
              </li>
              <li>
                <a href="/services/luxe" className="text-primary-foreground/80 hover:text-secondary transition-colors">
                  Véhicules de luxe
                </a>
              </li>
              <li>
                <a
                  href="/services/assurance"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  Assurance complète
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Contact</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-secondary" />
                <span className="text-primary-foreground/80">
                  123 Avenue Mohammed V<br />
                  Casablanca, Maroc
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-secondary" />
                <a
                  href="tel:+212522123456"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  +212 522 123 456
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-secondary" />
                <a
                  href="mailto:contact@autoloc.ma"
                  className="text-primary-foreground/80 hover:text-secondary transition-colors"
                >
                  contact@autoloc.ma
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-primary-foreground/20 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-primary-foreground/60">© 2024 AutoLoc.ma. Tous droits réservés.</div>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="/mentions-legales" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                Mentions légales
              </a>
              <a
                href="/politique-confidentialite"
                className="text-primary-foreground/60 hover:text-secondary transition-colors"
              >
                Politique de confidentialité
              </a>
              <a
                href="/conditions-generales"
                className="text-primary-foreground/60 hover:text-secondary transition-colors"
              >
                Conditions générales
              </a>
              <a href="/cgv" className="text-primary-foreground/60 hover:text-secondary transition-colors">
                CGV
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
