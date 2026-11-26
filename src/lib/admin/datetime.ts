const DUBLIN = "Europe/Dublin";

/** Convert a `datetime-local` value (Europe/Dublin wall time) to UTC ISO-8601. */
export function dublinLocalToIso(local: string): string {
  const normalized = local.length === 16 ? `${local}:00` : local;
  const utcGuess = Date.parse(`${normalized}Z`);
  if (Number.isNaN(utcGuess)) {
    throw new Error("Invalid datetime");
  }

  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: DUBLIN,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  });

  const parts = Object.fromEntries(
    dtf
      .formatToParts(new Date(utcGuess))
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  ) as Record<string, string>;

  const asIfUtc = Date.parse(
    `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}:${parts.second}Z`,
  );
  const offsetMs = asIfUtc - utcGuess;
  return new Date(utcGuess - offsetMs).toISOString();
}

/** Format an API ISO timestamp for a `datetime-local` input in Europe/Dublin. */
export function isoToDublinLocalInput(iso: string | null | undefined): string {
  if (!iso) return "";
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";

  const dtf = new Intl.DateTimeFormat("en-CA", {
    timeZone: DUBLIN,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = Object.fromEntries(
    dtf
      .formatToParts(date)
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  ) as Record<string, string>;

  return `${parts.year}-${parts.month}-${parts.day}T${parts.hour}:${parts.minute}`;
}
