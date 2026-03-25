import Link from "next/link";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import { urgence, brand } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Urgence serrurerie — Serrure & Cie Lyon",
  description: "Dépannage serrurerie en urgence sur Lyon et métropole. Astreinte 7j/7, devis avant déplacement.",
};

export default function UrgencePage() {
  return (
    <div>
      <PageHero title={urgence.title} subtitle={urgence.intro} />
      <section className="max-w-4xl mx-auto px-4 py-12">
        <div className="relative aspect-video w-full max-w-2xl mx-auto rounded-xl overflow-hidden mb-10 bg-primary/5">
          <Image src="/images/gallery-1.jpg" alt="Intervention urgence serrurerie" fill className="object-cover" />
        </div>
        <ul className="space-y-4 text-gray-700 leading-relaxed">
          {urgence.bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className="text-secondary font-bold">✓</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <div className="mt-10 flex flex-wrap gap-4">
          <a href={brand.phoneHref} className="rounded-lg bg-primary text-white px-6 py-3 font-medium hover:opacity-90">
            Appeler le {brand.phone}
          </a>
          <Link href="/tarifs-transparents" className="rounded-lg border-2 border-primary text-primary px-6 py-3 font-medium hover:bg-primary hover:text-white">
            Voir les tarifs indicatifs
          </Link>
        </div>
      </section>
    </div>
  );
}
