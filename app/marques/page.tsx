import PageHero from "@/components/PageHero";
import { marques } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Marques de serrures — Serrure & Cie Lyon",
  description: "Installation et dépannage Vachette, Fichet, Bricard, Heracles, Iseo et autres marques professionnelles.",
};

export default function MarquesPage() {
  return (
    <div>
      <PageHero title={marques.title} subtitle={marques.intro} />
      <section className="max-w-4xl mx-auto px-4 py-12">
        <ul className="flex flex-wrap gap-3 justify-center">
          {marques.list.map((m) => (
            <li key={m} className="rounded-full bg-white border border-primary/20 px-5 py-2 text-gray-800 font-medium">
              {m}
            </li>
          ))}
        </ul>
        <p className="mt-10 text-center text-gray-600 text-sm max-w-2xl mx-auto">{marques.footer}</p>
      </section>
    </div>
  );
}
