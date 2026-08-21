import { createFileRoute, Link } from "@tanstack/react-router";
import { events, loc } from "@/data/catalog";
import { t } from "@/lib/copy";
import { formatDate, formatPrice } from "@/lib/format";
import { useUi } from "@/lib/store";

export const Route = createFileRoute("/events")({ component: EventsPage });

function EventsPage() {
  const lang = useUi((s) => s.lang);
  const upcoming = events.filter((e) => e.date >= "2026-08-21");
  const past = events.filter((e) => e.date < "2026-08-21");

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="font-display text-4xl md:text-5xl">{t(lang, "navEvents")}</h1>
      <ul className="mt-10 grid gap-8">
        {upcoming.map((e) => (
          <li key={e.slug}>
            <Link to="/events/$slug" params={{ slug: e.slug }} className="grid gap-6 border-t border-line pt-8 md:grid-cols-[1fr_1.4fr] md:items-center">
              <img src={e.image} alt="" className="aspect-[4/3] w-full object-cover" />
              <div>
                <p className="text-xs uppercase tracking-[0.16em] text-muted">{e.kind}</p>
                <h2 className="mt-2 font-display text-3xl">{loc(e.title, lang)}</h2>
                <p className="mt-2 text-sm text-muted">
                  {formatDate(e.date, lang)} · {e.time} · {loc(e.venue, lang)}
                </p>
                {e.priceFrom != null && (
                  <p className="mt-2 text-sm tabular-nums">
                    {formatPrice(e.priceFrom, lang)}
                    {e.priceTo ? ` – ${formatPrice(e.priceTo, lang)}` : ""}
                  </p>
                )}
                <p className="mt-3 text-ink-soft">{loc(e.excerpt, lang)}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
      <h2 className="mt-16 text-xs font-medium uppercase tracking-[0.18em] text-muted">{t(lang, "past")}</h2>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {past.map((e) => (
          <li key={e.slug}>
            <Link to="/events/$slug" params={{ slug: e.slug }} className="flex flex-col gap-1 py-4 md:flex-row md:justify-between">
              <span className="font-display text-xl">{loc(e.title, lang)}</span>
              <span className="text-sm text-muted">{formatDate(e.date, lang)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
