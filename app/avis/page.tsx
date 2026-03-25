import Link from "next/link";
import PageHero from "@/components/PageHero";
import { avisPage, testimonials, brand } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Avis clients — Serrure & Cie Lyon",
  description: "Témoignages clients — serrurerie et dépannage à Lyon.",
};

export default function AvisPage() {
  return (
    <div>
      <PageHero title={avisPage.title} subtitle={avisPage.intro} />
      <section className="max-w-4xl mx-auto px-4 py-12 space-y-8">
        {testimonials.map((t) => (
          <blockquote key={t.author} className="rounded-xl border border-primary/15 bg-white p-8 shadow-sm">
            <p className="text-gray-800 leading-relaxed text-lg">&ldquo;{t.text}&rdquo;</p>
            <footer className="mt-6 text-primary font-medium">— {t.author}</footer>
          </blockquote>
        ))}
        <p className="text-center text-gray-600">
          Vous souhaitez nous confier un avis après intervention ?{" "}
          <Link href="/contact" className="text-primary font-medium hover:underline">
            Écrivez-nous
          </Link>{" "}
          ou appelez le{" "}
          <a href={brand.phoneHref} className="text-primary font-medium">
            {brand.phone}
          </a>
          .
        </p>
      </section>
    </div>
  );
}
