export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function formatDate(date: Date): string {
  if (Number.isNaN(date.getTime())) return "UNKNOWN";
  return date.toISOString().slice(0, 10).replaceAll("-", ".");
}

export function padNumber(value: number, length = 2): string {
  return String(value).padStart(length, "0");
}

export function formatCount(value: number): string {
  return value.toLocaleString("en-US");
}
