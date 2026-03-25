const backend = process.env.NEXT_PUBLIC_BACKEND_URL ?? "";
const siteId = process.env.NEXT_PUBLIC_SITE_ID ?? "serrurier-cie";

export async function postContact(body: {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}) {
  if (!backend) {
    throw new Error("Backend non configuré : ajoutez NEXT_PUBLIC_BACKEND_URL dans .env.local");
  }
  const res = await fetch(`${backend}/api/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ site_id: siteId, ...body }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(typeof err?.error === "string" ? err.error : "Envoi impossible");
  }
  return res.json() as Promise<{ ok: boolean }>;
}

export async function postBooking(body: {
  customer_name: string;
  customer_email: string;
  customer_phone?: string;
  date: string;
  time_slot?: string;
  type?: string;
  notes?: string;
}) {
  if (!backend) {
    throw new Error("Backend non configuré : ajoutez NEXT_PUBLIC_BACKEND_URL dans .env.local");
  }
  const res = await fetch(`${backend}/api/booking`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ site_id: siteId, ...body }),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(typeof err?.error === "string" ? err.error : "Envoi impossible");
  }
  return res.json() as Promise<{ ok: boolean }>;
}
