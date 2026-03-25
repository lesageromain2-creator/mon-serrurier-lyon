type Props = { title: string; subtitle?: string };

export default function PageHero({ title, subtitle }: Props) {
  return (
    <section className="bg-primary text-white py-14 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-heading text-3xl md:text-4xl font-semibold tracking-tight">{title}</h1>
        {subtitle && <p className="mt-4 text-lg text-white/90 leading-relaxed">{subtitle}</p>}
      </div>
    </section>
  );
}
