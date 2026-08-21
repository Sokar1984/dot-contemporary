import { createFileRoute, Link } from "@tanstack/react-router";
import { exhibitions, getArtist, loc } from "@/data/catalog";
import { t } from "@/lib/copy";
import { formatRange } from "@/lib/format";
import { useUi } from "@/lib/store";

export const Route = createFileRoute("/exhibitions")({ component: ExhibitionsPage });

function ExhibitionsPage() {
  const lang = useUi((s) => s.lang);
  const current = exhibitions.filter((e) => e.status === "current");
  const past = exhibitions.filter((e) => e.status !== "current");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="font-display text-4xl md:text-5xl">{t(lang, "navExhibitions")}</h1>
      <div className="mt-10 grid gap-12">
        {current.map((e) => {
          const artist = getArtist(e.artists[0] ?? "");
          return (
            <Link key={e.slug} to="/exhibitions/$slug" params={{ slug: e.slug }} className="grid gap-6 md:grid-cols-2 md:items-center">
              <img src={e.image} alt="" className="aspect-[16/10] w-full object-cover" />
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{t(lang, "currentExhibition")}</p>
                <h2 className="mt-2 font-display text-4xl">
                  {artist?.name} / {loc(e.title, lang)}
                </h2>
                <p className="mt-2 text-sm text-muted">{formatRange(e.start, e.end, lang)}</p>
                <p className="mt-4 text-ink-soft">{loc(e.excerpt, lang)}</p>
              </div>
            </Link>
          );
        })}
      </div>
      <h2 className="mt-16 text-xs font-medium uppercase tracking-[0.18em] text-muted">{t(lang, "past")}</h2>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {past.map((e) => {
          const artist = getArtist(e.artists[0] ?? "");
          return (
            <li key={e.slug}>
              <Link to="/exhibitions/$slug" params={{ slug: e.slug }} className="flex flex-col gap-1 py-5 md:flex-row md:items-baseline md:justify-between">
                <span className="font-display text-xl">
                  {artist?.name ? `${artist.name} / ` : ""}
                  {loc(e.title, lang)}
                </span>
                <span className="text-sm text-muted">{formatRange(e.start, e.end, lang)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
