import PageHero from "@/components/PageHero";
import { securisation, brand } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sécurisation — Serrure & Cie Lyon",
  description: "Conseil en serrures, blindage, normes A2P, copropriété et locaux professionnels à Lyon.",
};

export default function SecurisationPage() {
  return (
    <div>
      <PageHero title={securisation.title} subtitle={securisation.intro} />
      <section className="max-w-3xl mx-auto px-4 py-12 space-y-10">
        {securisation.sections.map((s) => (
          <div key={s.h}>
            <h2 className="font-heading text-xl text-primary mb-3">{s.h}</h2>
            <p className="text-gray-700 leading-relaxed">{s.p}</p>
          </div>
        ))}
        <a href={brand.phoneHref} className="inline-block rounded-lg bg-primary text-white px-6 py-3 font-medium hover:opacity-90">
          Parler de mon projet au {brand.phone}
        </a>
      </section>
    </div>
  );
}
