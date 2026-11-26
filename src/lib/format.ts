const DUBLIN = "Europe/Dublin";

export function formatEventDate(iso: string | null | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
    timeZone: DUBLIN,
  }).format(date);
}

export function formatEventDateTime(iso: string | null | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: DUBLIN,
  }).format(date);
}

export function formatEuroFromCents(cents: number): string {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
  }).format(cents / 100);
}

export function formatSpotsRemaining(spots: number | null | undefined): string | null {
  if (spots === null || spots === undefined) return null;
  if (spots === 0) return "Sold out";
  if (spots === 1) return "1 spot remaining";
  return `${spots} spots remaining`;
}
