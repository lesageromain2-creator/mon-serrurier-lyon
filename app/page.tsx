import Link from "next/link";
import Image from "next/image";
import { home, testimonials, brand } from "@/lib/siteCopy";

export default function HomePage() {
  const galleryImages = [
    { src: "/images/gallery-1.jpg", alt: "Dépannage serrurerie — ouverture de porte" },
    { src: "/images/gallery-2.jpg", alt: "Serrure et cylindre — pose" },
    { src: "/images/gallery-3.jpg", alt: "Blindage — porte d'entrée" },
    { src: "/images/gallery-4.jpg", alt: "Sécurisation — normes A2P" },
    { src: "/images/gallery-5.jpg", alt: "Serrurerie bâtiment — accès sécurisés" },
    { src: "/images/gallery-6.jpg", alt: "Intervention serrurerie — chantier" },
  ];

  return (
    <div className="min-h-screen">
      <section className="relative bg-secondary/20 py-24 px-4 md:py-32 text-center overflow-hidden">
        <Image src="/images/hero.jpg" alt="Serrurerie et sécurisation" fill priority className="object-cover opacity-20" />
        <div className="relative z-10">
          <p className="text-sm font-medium uppercase tracking-wider text-primary/80 mb-2">{brand.name} — Lyon</p>
          <h1 className="font-heading text-4xl md:text-5xl font-semibold text-primary tracking-tight">
            Serrurier de confiance — dépannage et sécurisation
          </h1>
          <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
            Ouverture de porte, changement de serrure, blindage. Intervention sur Lyon et agglomération — devis gratuit avant
            accord.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href={brand.phoneHref} className="rounded-lg bg-primary text-white px-6 py-3 font-medium hover:opacity-90">
              Appeler pour un dépannage
            </a>
            <Link href="/services" className="rounded-lg border-2 border-primary text-primary px-6 py-3 font-medium hover:bg-primary hover:text-white">
              Nos services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-10 px-4 bg-white border-y border-primary/10">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {home.stats.map((s) => (
            <div key={s.label} className="text-center p-4 rounded-xl bg-accent/50">
              <p className="font-heading text-2xl font-semibold text-primary">{s.value}</p>
              <p className="font-medium text-gray-800">{s.label}</p>
              <p className="text-sm text-gray-600 mt-1">{s.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 items-center">
          <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl bg-primary/5">
            <Image src="/images/about.jpg" alt="Équipe serrurerie Serrure & Cie" fill className="object-cover" />
          </div>
          <div>
            <h2 className="font-heading text-3xl text-primary mb-4">Une équipe réactive et qualifiée à votre service</h2>
            <p className="text-gray-700 leading-relaxed">
              Serrure & Cie intervient depuis plus de vingt ans pour les particuliers et les professionnels. Ouverture de porte
              en cas de perte de clés, remplacement de cylindre, pose de serrures multipoints ou blindage : nous assurons des
              prestations soignées et des tarifs transparents.
            </p>
            <p className="mt-4 text-gray-700 leading-relaxed">Devis gratuit avant toute intervention.</p>
            <Link href="/a-propos" className="inline-block mt-6 text-primary font-medium hover:underline">
              En savoir plus sur l&apos;entreprise →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-secondary/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl text-primary mb-2 text-center">Nos prestations</h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-10">
            Dépannage urgent ou projet de sécurisation : une équipe dédiée pour les particuliers, commerces et copropriétés.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {home.servicesTeaser.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="block rounded-xl border border-primary/15 bg-white p-6 shadow-sm hover:border-primary/40 hover:shadow transition"
              >
                <h3 className="font-heading text-xl text-primary font-semibold">{s.title}</h3>
                <p className="mt-2 text-gray-700 text-sm leading-relaxed">{s.desc}</p>
                <span className="inline-block mt-4 text-primary text-sm font-medium">Voir le détail →</span>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/services" className="rounded-lg border-2 border-primary text-primary px-6 py-3 font-medium hover:bg-primary hover:text-white inline-block">
              Tous les services
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl text-primary mb-10 text-center">Comment ça se passe ?</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {home.process.map((step) => (
              <div key={step.title} className="relative pl-4 border-l-2 border-secondary">
                <h3 className="font-heading font-semibold text-primary">{step.title}</h3>
                <p className="mt-2 text-gray-700 text-sm leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="gallery" className="py-16 px-4 bg-secondary/10">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl text-primary mb-6 text-center">Réalisations</h2>
          <p className="text-center text-gray-600 mb-8 max-w-2xl mx-auto">
            Une sélection d&apos;interventions : dépannage, remplacement de serrure et blindage.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {galleryImages.map((img) => (
              <div key={img.src} className="relative w-full aspect-[4/3] overflow-hidden rounded-xl bg-white/60">
                <Image src={img.src} alt={img.alt} fill className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-heading text-3xl text-primary mb-8 text-center">Ils nous font confiance</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <blockquote key={t.author} className="rounded-xl bg-accent/50 p-6 border border-primary/10">
                <p className="text-gray-700 text-sm leading-relaxed">&ldquo;{t.text}&rdquo;</p>
                <footer className="mt-4 text-sm font-medium text-primary">— {t.author}</footer>
              </blockquote>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link href="/avis" className="text-primary font-medium hover:underline">
              Voir tous les avis
            </Link>
          </p>
        </div>
      </section>

      <section id="engagements" className="py-16 px-4 bg-secondary/10">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-heading text-3xl text-primary mb-6">Nos engagements</h2>
          <ul className="space-y-3 text-gray-700 leading-relaxed">
            <li>• Plus de vingt ans d&apos;expérience à Lyon.</li>
            <li>• Blindage et serrures multipoints aux normes annoncées au devis.</li>
            <li>• Dépannage 7j/7 — astreinte selon plages communiquées au téléphone.</li>
            <li>• Devis gratuit avant toute intervention, tarifs transparents.</li>
          </ul>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/tarifs-transparents" className="text-primary font-medium hover:underline">
              Voir les tarifs indicatifs
            </Link>
            <span className="text-gray-400">|</span>
            <Link href="/faq" className="text-primary font-medium hover:underline">
              FAQ
            </Link>
          </div>
        </div>
      </section>

      <section id="contact" className="py-16 px-4 bg-primary text-white text-center">
        <h2 className="font-heading text-2xl md:text-3xl mb-4">Besoin d&apos;un serrurier ? Réaction rapide garantie</h2>
        <p className="mb-6 text-white/90">Lun–Sam 8h–19h, dépannage 7j/7.</p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href={brand.phoneHref} className="inline-block rounded-lg bg-secondary text-primary px-6 py-3 font-medium hover:bg-white">
            Appeler le {brand.phone}
          </a>
          <Link href="/devis" className="inline-block rounded-lg border-2 border-white text-white px-6 py-3 font-medium hover:bg-white hover:text-primary">
            Demander un devis
          </Link>
        </div>
      </section>
    </div>
  );
}
