import { Link } from "@tanstack/react-router";
import { getArtist, loc, type Lang, type Work } from "@/data/catalog";
import { formatWorkPrice } from "@/lib/format";
import { t } from "@/lib/copy";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function WorkCard({ work, lang, featured }: { work: Work; lang: Lang; featured?: boolean }) {
  const artist = getArtist(work.artistSlug);
  const sold = work.availability === "sold";

  return (
    <Link to="/works/$slug" params={{ slug: work.slug }} className="group block">
      <div className="relative overflow-hidden bg-paper-2">
        <img
          src={work.image}
          alt={`${artist?.name} — ${work.title}`}
          className={cn(
            "work-frame w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]",
            featured ? "aspect-[4/5]" : "aspect-[4/5] sm:aspect-[3/4]",
            sold && "opacity-80",
          )}
        />
        {sold && (
          <Badge variant="sold" className="absolute left-3 top-3">
            {t(lang, "sold")}
          </Badge>
        )}
      </div>
      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-sm text-ink">{artist?.name}</p>
          <p className="truncate font-display text-lg leading-snug text-ink-soft">{work.title}</p>
          <p className="mt-1 text-xs text-muted">
            {work.widthCm} × {work.heightCm} cm · {loc(work.mediumLabel, lang)}
          </p>
        </div>
        <p className="shrink-0 text-sm tabular-nums text-ink">{formatWorkPrice(work, lang)}</p>
      </div>
    </Link>
  );
}
