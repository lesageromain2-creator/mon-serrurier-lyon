import PageHero from "@/components/PageHero";
import { zones, brand } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Zones d'intervention — Serrure & Cie Lyon",
  description: "Serrurier sur Lyon, Villeurbanne, Caluire, Bron et métropole. Déplacements et délais au téléphone.",
};

export default function ZonesPage() {
  return (
    <div>
      <PageHero title={zones.title} subtitle={zones.intro} />
      <section className="max-w-4xl mx-auto px-4 py-12">
        <ul className="grid sm:grid-cols-2 gap-3">
          {zones.cities.map((c) => (
            <li key={c} className="rounded-lg bg-white border border-primary/10 px-4 py-3 text-gray-800">
              {c}
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center">
          <a href={brand.phoneHref} className="inline-block rounded-lg bg-primary text-white px-6 py-3 font-medium hover:opacity-90">
            Vérifier les délais pour votre adresse
          </a>
        </p>
      </section>
    </div>
  );
}
