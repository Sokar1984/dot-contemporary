import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getArtist, getWork, loc, relatedWorks, worksByArtist } from "@/data/catalog";
import { t } from "@/lib/copy";
import { formatDims, formatWorkPrice } from "@/lib/format";
import { useCart, useUi } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { InquireForm } from "@/components/inquire-form";
import { SizeGuide } from "@/components/size-guide";
import { WorkCard } from "@/components/work-card";
import { toast } from "sonner";

export const Route = createFileRoute("/works/$slug")({ component: WorkPage });

function WorkPage() {
  const { slug } = Route.useParams();
  const lang = useUi((s) => s.lang);
  const add = useCart((s) => s.add);
  const work = getWork(slug);
  const [open, setOpen] = useState<"price" | "viewing" | null>(null);

  if (!work) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <p className="font-display text-3xl">404</p>
        <Link to="/collection" className="mt-4 inline-block underline">
          {t(lang, "backToShop")}
        </Link>
      </div>
    );
  }

  const artist = getArtist(work.artistSlug);
  const related = relatedWorks(work, 3);
  const sold = work.availability === "sold";
  const canBuy = !sold && work.price != null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 md:py-12">
      <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="bg-paper-2">
          <img
            src={work.image}
            alt={`${artist?.name} — ${work.title}`}
            className="work-frame mx-auto max-h-[80vh] w-full object-contain"
          />
        </div>
        <div>
          {artist && (
            <Link to="/artists/$slug" params={{ slug: artist.slug }} className="text-sm underline-offset-4 hover:underline">
              {artist.name}
              {artist.born ? ` (*${artist.born})` : ""}
            </Link>
          )}
          <h1 className="mt-2 font-display text-4xl md:text-5xl">{work.title}</h1>
          <p className="mt-4 font-display text-2xl tabular-nums">{formatWorkPrice(work, lang)}</p>
          <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            <dt className="text-muted">{t(lang, "year")}</dt>
            <dd>{work.year}</dd>
            <dt className="text-muted">{t(lang, "technique")}</dt>
            <dd>{loc(work.mediumLabel, lang)}</dd>
            <dt className="text-muted">{t(lang, "dimensions")}</dt>
            <dd>{formatDims(work)}</dd>
            <dt className="text-muted">{t(lang, "framed")}</dt>
            <dd>{work.framed ? t(lang, "framed") : t(lang, "unframed")}</dd>
          </dl>
          <p className="mt-6 text-ink-soft">{loc(work.description, lang)}</p>
          <ul className="mt-6 space-y-1 text-sm text-muted">
            <li>{t(lang, "certificate")}</li>
            <li>{t(lang, "delivery")}</li>
            <li>{t(lang, "firstSale")}</li>
            <li>{t(lang, "vatIncluded")}</li>
          </ul>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {canBuy && (
              <Button
                onClick={() => {
                  add(work.slug);
                  toast.success(t(lang, "addToCart"));
                }}
              >
                {t(lang, "addToCart")}
              </Button>
            )}
            {!sold && !canBuy && (
              <Button onClick={() => setOpen("price")}>{t(lang, "requestPrice")}</Button>
            )}
            {!sold && (
              <Button variant="outline" onClick={() => setOpen("viewing")}>
                {t(lang, "bookViewing")}
              </Button>
            )}
            {sold && (
              <Button asChild variant="outline">
                <Link to="/collection">{t(lang, "viewAll")}</Link>
              </Button>
            )}
          </div>
          <div className="mt-10 border-t border-line pt-8">
            <SizeGuide work={work} lang={lang} />
          </div>
        </div>
      </div>

      {artist && (
        <section className="mt-16 grid gap-6 border-t border-line pt-10 md:grid-cols-[1fr_1.4fr]">
          <h2 className="font-display text-2xl">{t(lang, "aboutArtist")}</h2>
          <div>
            <p className="text-ink-soft">{loc(artist.bio, lang)}</p>
            <Link
              to="/artists/$slug"
              params={{ slug: artist.slug }}
              className="mt-4 inline-block text-sm underline underline-offset-4"
            >
              {artist.name} · {worksByArtist(artist.slug).length} {t(lang, "results")}
            </Link>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="mb-8 font-display text-2xl">{t(lang, "related")}</h2>
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {related.map((w) => (
              <WorkCard key={w.slug} work={w} lang={lang} />
            ))}
          </div>
        </section>
      )}

      <Dialog open={open !== null} onOpenChange={(v) => !v && setOpen(null)}>
        <DialogContent>
          {open && <InquireForm kind={open} workSlug={work.slug} onDone={() => setOpen(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
