import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Prefix a public-folder path with Vite `BASE_URL` (needed on GitHub Pages). */
export function assetUrl(path: string) {
  const base = import.meta.env.BASE_URL ?? "/";
  if (!path) return base;
  if (/^https?:\/\//.test(path)) return path;
  if (base !== "/" && path.startsWith(base)) return path;
  const trimmed = path.startsWith("/") ? path.slice(1) : path;
  return `${base}${trimmed}`;
}
