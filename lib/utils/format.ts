/**
 * French-locale display formatters. Every user-facing number, date and monogram
 * flows through here so the presentation layer never re-implements `fr-FR`
 * conventions (comma decimals, spaced thousands).
 */
const numberFormat = new Intl.NumberFormat("fr-FR");

const dateFormat = new Intl.DateTimeFormat("fr-FR", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const timeFormat = new Intl.DateTimeFormat("fr-FR", {
  hour: "2-digit",
  minute: "2-digit",
});

export function formatNumber(value: number) {
  return numberFormat.format(Math.round(value));
}

/** Raw decimal with a comma separator, no unit (e.g. `4,9`). */
export function formatDecimal(value: number, digits = 1) {
  return value.toFixed(digits).replace(".", ",");
}

export function formatPercent(value: number, digits = 1) {
  return `${formatDecimal(value, digits)} %`;
}

export function formatPrice(value: number) {
  return `${formatDecimal(value, 2)} €`;
}

export function formatDate(iso: string) {
  return dateFormat.format(new Date(iso));
}

export function formatTime(iso: string) {
  return timeFormat.format(new Date(iso));
}

/** Up-to-two-letter uppercase monogram from a person's name. */
export function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}
