"use client";

import { useState } from "react";
import { postContact } from "@/lib/api";

type Props = {
  defaultSubject?: string;
  submitLabel?: string;
};

export default function ContactForm({ defaultSubject = "", submitLabel = "Envoyer" }: Props) {
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") ?? "").trim();
    const email = String(fd.get("email") ?? "").trim();
    const phone = String(fd.get("phone") ?? "").trim();
    const subject = String(fd.get("subject") ?? "").trim() || defaultSubject || "Contact site";
    const message = String(fd.get("message") ?? "").trim();
    if (!name || !email || !message) {
      setError("Merci de remplir au minimum nom, e-mail et message.");
      return;
    }
    setStatus("loading");
    try {
      await postContact({ name, email, phone: phone || undefined, subject, message });
      setStatus("ok");
      e.currentTarget.reset();
    } catch (err) {
      setStatus("err");
      setError(err instanceof Error ? err.message : "Erreur réseau. Vérifiez la configuration du backend.");
    }
  }

  const noBackend = typeof process.env.NEXT_PUBLIC_BACKEND_URL !== "string" || !process.env.NEXT_PUBLIC_BACKEND_URL;

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-xl">
      {noBackend && (
        <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          Mode démo : configurez <code className="text-xs">NEXT_PUBLIC_BACKEND_URL</code> dans{" "}
          <code className="text-xs">.env.local</code> pour enregistrer les messages.
        </p>
      )}
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
          Nom *
        </label>
        <input
          id="name"
          name="name"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900"
          autoComplete="name"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          E-mail *
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900"
          autoComplete="email"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-1">
          Téléphone
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900"
          autoComplete="tel"
        />
      </div>
      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-1">
          Sujet
        </label>
        <input
          id="subject"
          name="subject"
          defaultValue={defaultSubject}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
          Message *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900"
        />
      </div>
      {error && <p className="text-sm text-red-600">{error}</p>}
      {status === "ok" && <p className="text-sm text-green-700">Message envoyé. Nous vous recontactons rapidement.</p>}
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-lg bg-primary text-white px-6 py-3 font-medium hover:opacity-90 disabled:opacity-60"
      >
        {status === "loading" ? "Envoi…" : submitLabel}
      </button>
    </form>
  );
}
