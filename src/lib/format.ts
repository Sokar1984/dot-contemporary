import type { Lang, Work } from "@/data/catalog";
import { t } from "@/lib/copy";

export function formatPrice(value: number, lang: Lang) {
  return new Intl.NumberFormat(lang === "sk" ? "sk-SK" : "en-GB", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatWorkPrice(work: Work, lang: Lang) {
  if (work.availability === "sold") return t(lang, "sold");
  if (work.price == null) return t(lang, "priceOnRequest");
  return formatPrice(work.price, lang);
}

export function formatDims(work: Work) {
  return `${work.widthCm} × ${work.heightCm} cm`;
}

export function formatDate(iso: string, lang: Lang) {
  const d = new Date(`${iso}T12:00:00`);
  return new Intl.DateTimeFormat(lang === "sk" ? "sk-SK" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
}

export function formatRange(start: string, end: string, lang: Lang) {
  return `${formatDate(start, lang)} – ${formatDate(end, lang)}`;
}

export function cnJoin(parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(" · ");
}
