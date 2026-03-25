import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { contactPage, brand } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact — Serrure & Cie Lyon",
  description: "Contactez votre serrurier à Lyon : formulaire, téléphone, adresse.",
};

export default function ContactPage() {
  return (
    <div>
      <PageHero title={contactPage.title} subtitle={contactPage.intro} />
      <section className="max-w-6xl mx-auto px-4 py-12 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="font-heading text-xl text-primary mb-4">Coordonnées</h2>
          <ul className="space-y-3 text-gray-700">
            <li>
              <strong>Adresse</strong>
              <br />
              {brand.address}
            </li>
            <li>
              <strong>Téléphone</strong>
              <br />
              <a href={brand.phoneHref} className="text-primary font-semibold text-lg">
                {brand.phone}
              </a>
            </li>
            <li>
              <strong>E-mail</strong>
              <br />
              <a href={`mailto:${brand.email}`} className="text-primary">
                {brand.email}
              </a>
            </li>
            <li>
              <strong>Horaires</strong>
              <br />
              {brand.hours}
            </li>
          </ul>
        </div>
        <div>
          <h2 className="font-heading text-xl text-primary mb-4">Formulaire</h2>
          <ContactForm defaultSubject="Contact depuis le site" />
        </div>
      </section>
    </div>
  );
}
