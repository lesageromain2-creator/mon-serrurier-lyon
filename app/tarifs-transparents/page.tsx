import PageHero from "@/components/PageHero";
import { tarifs, brand } from "@/lib/siteCopy";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tarifs — Serrure & Cie Lyon",
  description: "Tarifs indicatifs serrurerie : ouverture de porte, cylindre, multipoints. Devis gratuit avant intervention.",
};

export default function TarifsPage() {
  return (
    <div>
      <PageHero title={tarifs.title} subtitle={tarifs.intro} />
      <section className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        {tarifs.tables.map((table) => (
          <div key={table.name}>
            <h2 className="font-heading text-xl text-primary mb-4">{table.name}</h2>
            <div className="overflow-x-auto rounded-xl border border-primary/15 bg-white">
              <table className="w-full text-sm">
                <tbody>
                  {table.rows.map((row) => (
                    <tr key={row.label} className="border-b border-primary/10 last:border-0">
                      <td className="px-4 py-3 text-gray-800">{row.label}</td>
                      <td className="px-4 py-3 text-right font-medium text-primary whitespace-nowrap">{row.price}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
        <p className="text-sm text-gray-600 bg-accent/50 rounded-lg p-4 border border-primary/10">{tarifs.note}</p>
        <p className="text-center">
          <a href={brand.phoneHref} className="inline-block rounded-lg bg-primary text-white px-6 py-3 font-medium hover:opacity-90">
            Obtenir un devis au {brand.phone}
          </a>
        </p>
      </section>
    </div>
  );
}
