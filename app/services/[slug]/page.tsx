import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/PageHero";
import { brand, servicePages } from "@/lib/siteCopy";
import type { Metadata } from "next";

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return servicePages.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const p = servicePages.find((s) => s.slug === params.slug);
  if (!p) return { title: "Service" };
  return {
    title: `${p.title} — ${brand.name}`,
    description: p.short.slice(0, 160),
  };
}

export default function ServiceDetailPage({ params }: Props) {
  const p = servicePages.find((s) => s.slug === params.slug);
  if (!p) notFound();

  return (
    <div>
      <PageHero title={p.title} subtitle={p.short} />
      <section className="max-w-4xl mx-auto px-4 py-12 grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-6 text-gray-700 leading-relaxed">
          {p.body.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <div className="flex flex-wrap gap-4 pt-4">
            <a href={brand.phoneHref} className="rounded-lg bg-primary text-white px-6 py-3 font-medium hover:opacity-90">
              Demander une intervention
            </a>
            <Link href="/devis" className="rounded-lg border-2 border-primary text-primary px-6 py-3 font-medium hover:bg-primary hover:text-white">
              Devis gratuit
            </Link>
          </div>
        </div>
        <div className="relative aspect-[3/4] rounded-xl overflow-hidden bg-primary/5 h-fit">
          <Image src="/images/about.jpg" alt={p.title} fill className="object-cover" />
        </div>
      </section>
    </div>
  );
}
