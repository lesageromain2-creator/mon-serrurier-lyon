import PageHero from "@/components/PageHero";
import { faq, brand } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ — Serrure & Cie Lyon",
  description: "Questions fréquentes : urgence, devis, tarifs, assurances, délais d'intervention.",
};

export default function FaqPage() {
  return (
    <div>
      <PageHero title={faq.title} />
      <section className="max-w-3xl mx-auto px-4 py-12 space-y-8">
        {faq.items.map((item) => (
          <div key={item.q} className="rounded-xl border border-primary/15 bg-white p-6">
            <h2 className="font-heading text-lg text-primary font-semibold">{item.q}</h2>
            <p className="mt-3 text-gray-700 leading-relaxed">{item.a}</p>
          </div>
        ))}
        <p className="text-center">
          <a href={brand.phoneHref} className="text-primary font-medium hover:underline">
            Une autre question ? Appelez le {brand.phone}
          </a>
        </p>
      </section>
    </div>
  );
}
