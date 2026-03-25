import Image from "next/image";
import { bandeauCopy, confianceImages, lyonImages } from "@/lib/visual-assets";

export default function LyonConfianceSection() {
  return (
    <div className="border-t border-primary/10 bg-white">
      <section className="py-14 px-4" aria-labelledby="bandeau-lyon">
        <div className="max-w-6xl mx-auto">
          <h2 id="bandeau-lyon" className="font-heading text-2xl md:text-3xl text-primary text-center mb-2">
            {bandeauCopy.lyonTitle}
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8 text-sm md:text-base">{bandeauCopy.lyonText}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
            {lyonImages.map((img) => (
              <figure key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-primary/5 shadow-sm">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-[1.02] transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14 px-4 bg-secondary/15 border-y border-primary/10" aria-labelledby="bandeau-confiance">
        <div className="max-w-6xl mx-auto">
          <h2 id="bandeau-confiance" className="font-heading text-2xl md:text-3xl text-primary text-center mb-2">
            {bandeauCopy.confianceTitle}
          </h2>
          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8 text-sm md:text-base">{bandeauCopy.confianceText}</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 md:gap-3">
            {confianceImages.map((img) => (
              <figure key={img.src} className="relative aspect-[4/3] overflow-hidden rounded-lg bg-white shadow-sm ring-1 ring-primary/10">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover hover:scale-[1.02] transition-transform duration-300"
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
