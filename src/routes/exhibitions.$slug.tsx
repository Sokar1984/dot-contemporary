import { createFileRoute, Link } from "@tanstack/react-router";
import { getArtist, getExhibition, loc, works } from "@/data/catalog";
import { t } from "@/lib/copy";
import { formatRange } from "@/lib/format";
import { useUi } from "@/lib/store";
import { WorkCard } from "@/components/work-card";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/exhibitions/$slug")({ component: ExhibitionPage });

function ExhibitionPage() {
  const { slug } = Route.useParams();
  const lang = useUi((s) => s.lang);
  const exhibition = getExhibition(slug);

  if (!exhibition) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <Link to="/exhibitions" className="underline">
          {t(lang, "navExhibitions")}
        </Link>
      </div>
    );
  }

  const names = exhibition.artists.map((s) => getArtist(s)?.name).filter(Boolean).join(", ");
  const related = works.filter((w) => w.exhibitionSlug === exhibition.slug);

  return (
    <div>
      <img src={exhibition.image} alt="" className="h-[42vh] min-h-[240px] w-full object-cover" />
      <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
        {exhibition.status === "current" && (
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{t(lang, "currentExhibition")}</p>
        )}
        <h1 className="mt-2 font-display text-4xl md:text-5xl">{loc(exhibition.title, lang)}</h1>
        <p className="mt-3 text-ink-soft">{names}</p>
        <p className="mt-1 text-sm text-muted">
          {formatRange(exhibition.start, exhibition.end, lang)} · {loc(exhibition.venue, lang)}
        </p>
        <p className="mt-2 text-sm text-muted">
          {lang === "sk" ? "Kurátorka" : "Curator"}: {exhibition.curator}
        </p>
        <p className="mt-8 text-lg text-ink-soft">{loc(exhibition.body, lang)}</p>
        <Button asChild className="mt-8" variant="outline">
          <Link to="/contact">{t(lang, "bookViewing")}</Link>
        </Button>
      </div>
      {related.length > 0 && (
        <div className="mx-auto max-w-6xl px-4 pb-16 md:px-6">
          <h2 className="mb-8 font-display text-2xl">{t(lang, "worksForSale")}</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((w) => (
              <WorkCard key={w.slug} work={w} lang={lang} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
