import { createFileRoute } from "@tanstack/react-router";
import { catalogs } from "@/data/catalog";
import { t } from "@/lib/copy";
import { useUi } from "@/lib/store";

export const Route = createFileRoute("/catalogs")({ component: CatalogsPage });

function CatalogsPage() {
  const lang = useUi((s) => s.lang);
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <h1 className="font-display text-4xl">{t(lang, "catalogs")}</h1>
      <p className="mt-3 text-ink-soft">
        {lang === "sk"
          ? "Portfóliá a výstavné katalógy. V ukážke sú názvy z archívu galérie — súbory PDF doplní prevádzka."
          : "Portfolios and exhibition catalogues. This preview lists titles from the gallery archive — PDFs are added in production."}
      </p>
      <ul className="mt-8 divide-y divide-line border-y border-line">
        {catalogs.map((c) => (
          <li key={c.title} className="flex items-baseline justify-between gap-4 py-4">
            <span className="font-display text-xl">{c.title}</span>
            <span className="text-sm text-muted">{c.year}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
