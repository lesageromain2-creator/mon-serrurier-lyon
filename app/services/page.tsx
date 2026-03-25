import Link from "next/link";
import PageHero from "@/components/PageHero";
import { servicesIndex, servicePages } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services — Serrure & Cie Lyon",
  description:
    "Ouverture de porte, blindage, rideaux métalliques, porte de garage, changement de serrure. Devis gratuit à Lyon.",
};

export default function ServicesPage() {
  return (
    <div>
      <PageHero title={servicesIndex.title} subtitle={servicesIndex.intro} />
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-6">
          {servicePages.map((s) => (
            <Link
              key={s.slug}
              href={`/services/${s.slug}`}
              className="block rounded-xl border border-primary/15 bg-white p-6 shadow-sm hover:border-primary/40 transition"
            >
              <h2 className="font-heading text-xl text-primary font-semibold">{s.title}</h2>
              <p className="mt-2 text-gray-600 text-sm">{s.short}</p>
              <span className="inline-block mt-4 text-primary text-sm font-medium">Lire la suite →</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
