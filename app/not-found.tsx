import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[50vh] flex flex-col items-center justify-center px-4 py-24">
      <h1 className="font-heading text-3xl text-primary">Page introuvable</h1>
      <p className="mt-4 text-gray-600 text-center">La page demandée n&apos;existe pas ou a été déplacée.</p>
      <Link href="/" className="mt-8 rounded-lg bg-primary text-white px-6 py-3 font-medium hover:opacity-90">
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
