import PageHero from "@/components/PageHero";
import { aPropos, brand } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos — Serrure & Cie Lyon",
  description: "Entreprise de serrurerie lyonnaise : expérience, transparence et qualité de pose.",
};

export default function AProposPage() {
  return (
    <div>
      <PageHero title={aPropos.title} />
      <section className="max-w-3xl mx-auto px-4 py-12 space-y-6 text-gray-700 leading-relaxed">
        {aPropos.body.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <a href={brand.phoneHref} className="inline-block mt-4 rounded-lg bg-primary text-white px-6 py-3 font-medium hover:opacity-90">
          Nous contacter
        </a>
      </section>
    </div>
  );
}
