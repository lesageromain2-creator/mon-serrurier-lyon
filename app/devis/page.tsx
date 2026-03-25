import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { devisPage, brand } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Devis gratuit — Serrure & Cie Lyon",
  description: "Demande de devis serrurerie à Lyon. Réponse rapide.",
};

export default function DevisPage() {
  return (
    <div>
      <PageHero title={devisPage.title} subtitle={devisPage.intro} />
      <section className="max-w-4xl mx-auto px-4 py-12">
        <p className="text-gray-600 mb-8">
          Pour une urgence, appelez directement le <a className="text-primary font-medium" href={brand.phoneHref}>{brand.phone}</a>.
        </p>
        <ContactForm defaultSubject="Demande de devis — site web" submitLabel="Envoyer la demande" />
      </section>
    </div>
  );
}
