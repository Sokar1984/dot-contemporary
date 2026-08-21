import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { WorkCard } from "@/components/work-card";
import {
  GALLERY,
  currentExhibition,
  featuredWorks,
  loc,
  upcomingEvents,
  getArtist,
} from "@/data/catalog";
import { t } from "@/lib/copy";
import { formatRange, formatDate } from "@/lib/format";
import { useUi } from "@/lib/store";
import { assetUrl } from "@/lib/utils";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const lang = useUi((s) => s.lang);
  const exhibition = currentExhibition();
  const event = upcomingEvents()[0];
  const selected = featuredWorks().slice(0, 6);
  const artist = exhibition ? getArtist(exhibition.artists[0] ?? "") : undefined;

  return (
    <div>
      <section className="relative">
        <img
          src={assetUrl("/images/hero.jpg")}
          alt="DOT. Contemporary, Jurkovičova tepláreň"
          className="h-[58vh] min-h-[320px] w-full object-cover md:h-[70vh]"
        />
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{t(lang, "since")}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-medium tracking-tight text-ink md:text-6xl">
          {t(lang, "heroTitle")}
        </h1>
        <p className="mt-5 max-w-2xl text-base text-ink-soft md:text-lg">{t(lang, "heroLead")}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild>
            <Link to="/collection">{t(lang, "buy")}</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/rent">{t(lang, "rent")}</Link>
          </Button>
          <Button asChild variant="ghost">
            <Link to="/exhibitions">{t(lang, "visit")}</Link>
          </Button>
        </div>
      </section>

      <section className="border-y border-line">
        <div className="mx-auto grid max-w-6xl gap-0 md:grid-cols-3">
          {[
            { to: "/collection", title: t(lang, "pillarBuy"), text: t(lang, "pillarBuyText") },
            { to: "/rent", title: t(lang, "pillarRent"), text: t(lang, "pillarRentText") },
            { to: "/exhibitions", title: t(lang, "pillarVisit"), text: t(lang, "pillarVisitText") },
          ].map((p) => (
            <Link
              key={p.to}
              to={p.to}
              className="group border-b border-line px-4 py-10 last:border-b-0 md:border-b-0 md:border-r md:px-8 md:last:border-r-0"
            >
              <h2 className="font-display text-2xl">{p.title}</h2>
              <p className="mt-3 text-sm text-ink-soft">{p.text}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm text-muted group-hover:text-ink">
                {t(lang, "viewAll")} <ArrowRight className="size-4" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {exhibition && (
        <section className="mx-auto grid max-w-6xl items-stretch gap-0 md:grid-cols-2">
          <img src={exhibition.image} alt="" className="h-72 w-full object-cover md:h-full md:min-h-[420px]" />
          <div className="flex flex-col justify-center px-4 py-10 md:px-12">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
              {t(lang, "currentExhibition")}
            </p>
            <h2 className="mt-3 font-display text-4xl">
              {artist?.name} / {loc(exhibition.title, lang)}
            </h2>
            <p className="mt-2 text-sm text-muted">{formatRange(exhibition.start, exhibition.end, lang)}</p>
            <p className="mt-4 text-ink-soft">{loc(exhibition.excerpt, lang)}</p>
            <p className="mt-2 text-sm text-muted">{loc(exhibition.venue, lang)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button asChild>
                <Link to="/exhibitions/$slug" params={{ slug: exhibition.slug }}>
                  {t(lang, "viewAll")}
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/collection">{t(lang, "worksForSale")}</Link>
              </Button>
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl">{t(lang, "featured")}</h2>
          <Link to="/collection" className="text-sm underline underline-offset-4">
            {t(lang, "viewAll")}
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {selected.map((w) => (
            <WorkCard key={w.slug} work={w} lang={lang} featured />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-paper-2">
        <div className="mx-auto grid max-w-6xl items-center gap-0 md:grid-cols-2">
          <div className="px-4 py-12 md:px-12">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{t(lang, "forCompanies")}</p>
            <h2 className="mt-3 font-display text-4xl">{t(lang, "pillarRent")}</h2>
            <p className="mt-4 max-w-md text-ink-soft">{t(lang, "rentalLead")}</p>
            <Button asChild className="mt-6">
              <Link to="/rent">{t(lang, "navRent")}</Link>
            </Button>
          </div>
          <img src={assetUrl("/images/rental.jpg")} alt="" className="h-72 w-full object-cover md:h-full md:min-h-[380px]" />
        </div>
      </section>

      {event && (
        <section className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{t(lang, "upcoming")}</p>
          <div className="mt-4 grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-center">
            <div>
              <h2 className="font-display text-4xl">{loc(event.title, lang)}</h2>
              <p className="mt-2 text-sm text-muted">
                {formatDate(event.date, lang)} · {event.time} · {loc(event.venue, lang)}
              </p>
              <p className="mt-4 max-w-xl text-ink-soft">{loc(event.excerpt, lang)}</p>
              <Button asChild className="mt-6">
                <Link to="/events/$slug" params={{ slug: event.slug }}>
                  {t(lang, "ticket")}
                </Link>
              </Button>
            </div>
            <img src={event.image} alt="" className="work-frame aspect-[4/3] w-full object-cover" />
          </div>
        </section>
      )}

      <section className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-10 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <p className="font-display text-2xl">{GALLERY.full}</p>
            <p className="text-sm text-muted">{loc(GALLERY.address, lang)}</p>
          </div>
          <p className="text-sm text-ink-soft">{loc(GALLERY.hours, lang)}</p>
        </div>
      </section>
    </div>
  );
}
