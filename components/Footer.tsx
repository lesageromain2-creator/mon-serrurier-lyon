import Link from "next/link";
import { brand } from "@/lib/siteCopy";
import LsdevFooterCredit from "@/components/LsdevFooterCredit";

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-12 px-4 pb-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="font-heading text-lg font-semibold mb-2">{brand.name}</h3>
          <p className="text-white/90 text-sm">
            Serrurier à Lyon. Ouverture de porte, changement de serrure, blindage, rideaux métalliques. Tarifs transparents.
          </p>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold mb-2">Services</h3>
          <ul className="space-y-1 text-sm text-white/90">
            <li>
              <Link href="/urgence" className="hover:text-secondary">
                Urgence 24h/24
              </Link>
            </li>
            <li>
              <Link href="/services" className="hover:text-secondary">
                Tous les services
              </Link>
            </li>
            <li>
              <Link href="/securisation" className="hover:text-secondary">
                Sécurisation
              </Link>
            </li>
            <li>
              <Link href="/tarifs-transparents" className="hover:text-secondary">
                Tarifs
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold mb-2">Informations</h3>
          <ul className="space-y-1 text-sm text-white/90">
            <li>
              <Link href="/a-propos" className="hover:text-secondary">
                À propos
              </Link>
            </li>
            <li>
              <Link href="/zones-intervention" className="hover:text-secondary">
                Zones d&apos;intervention
              </Link>
            </li>
            <li>
              <Link href="/marques" className="hover:text-secondary">
                Marques
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-secondary">
                FAQ
              </Link>
            </li>
            <li>
              <Link href="/avis" className="hover:text-secondary">
                Avis clients
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-heading text-lg font-semibold mb-2">Contact</h3>
          <p className="text-white/90 text-sm">{brand.address}</p>
          <p className="text-white/90 text-sm">{brand.hours}</p>
          <a href={brand.phoneHref} className="text-secondary font-medium">
            {brand.phone}
          </a>
          <br />
          <a href={`mailto:${brand.email}`} className="text-white/90 hover:text-white text-sm">
            {brand.email}
          </a>
        </div>
      </div>
      <p className="max-w-6xl mx-auto mt-8 pt-8 border-t border-white/20 text-center text-sm text-white/70">
        © {brand.name} — Serrurier Lyon —{" "}
        <Link href="/contact" className="hover:text-white">
          Contact
        </Link>
      </p>
      <LsdevFooterCredit />
    </footer>
  );
}
