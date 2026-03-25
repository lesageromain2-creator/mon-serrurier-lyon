"use client";

import Link from "next/link";
import { useState } from "react";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/urgence", label: "Urgence" },
  { href: "/services", label: "Services" },
  { href: "/zones-intervention", label: "Zones" },
  { href: "/tarifs-transparents", label: "Tarifs" },
  { href: "/securisation", label: "Sécurisation" },
  { href: "/marques", label: "Marques" },
  { href: "/devis", label: "Devis" },
  { href: "/avis", label: "Avis" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-primary/10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="font-heading text-xl font-semibold text-primary">Serrure & Cie</Link>
        <nav className="hidden xl:flex flex-wrap items-center justify-end gap-x-3 gap-y-1 text-sm max-w-3xl">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-gray-700 hover:text-primary font-medium">
              {l.label}
            </Link>
          ))}
        </nav>
        <a href="tel:0472002244" className="hidden xl:inline rounded-lg bg-primary text-white px-4 py-2 text-sm font-medium hover:opacity-90 shrink-0">
          04 72 00 22 44
        </a>
        <button className="xl:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">{open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}</svg>
        </button>
      </div>
      {open && (
        <div className="xl:hidden border-t border-primary/10 bg-white px-4 py-4 flex flex-col gap-2">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} className="text-gray-700 hover:text-primary font-medium" onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a href="tel:0472002244" className="text-primary font-semibold">04 72 00 22 44</a>
        </div>
      )}
    </header>
  );
}
