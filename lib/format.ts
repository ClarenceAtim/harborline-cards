// EUR is Harborline's store currency. USD remains in the type only so legacy
// pre-transfer orders can still be displayed accurately in admin/email code.
export type Currency = "USD" | "EUR";

export const toCents = (amount: number) => Math.round(amount * 100);

export const formatCents = (cents: number, currency: Currency = "EUR") =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency }).format(cents / 100);

export const formatPrice = (amount: number, currency: Currency = "EUR") => formatCents(toCents(amount), currency);

// Per-currency totals with the zero ones dropped, for display as separate
// lines. New orders have EUR only; USD can appear on legacy orders.
export function nonzeroTotals(
  totals: { USD: number; EUR: number },
  inCents = false,
): { currency: Currency; label: string }[] {
  return (["EUR", "USD"] as Currency[])
    .filter((c) => totals[c] > 0)
    .map((c) => ({ currency: c, label: inCents ? formatCents(totals[c], c) : formatPrice(totals[c], c) }));
}

export const slugify = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
