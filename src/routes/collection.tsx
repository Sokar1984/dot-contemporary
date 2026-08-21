import { useMemo, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { WorkCard } from "@/components/work-card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  artists,
  motifCopy,
  mediumCopy,
  works,
  loc,
  type Availability,
  type Medium,
  type Motif,
} from "@/data/catalog";
import { t } from "@/lib/copy";
import { useUi } from "@/lib/store";

export const Route = createFileRoute("/collection")({ component: CollectionPage });

type Sort = "new" | "price-asc" | "price-desc" | "size";

function CollectionPage() {
  const lang = useUi((s) => s.lang);
  const [q, setQ] = useState("");
  const [artist, setArtist] = useState("");
  const [medium, setMedium] = useState("");
  const [motif, setMotif] = useState("");
  const [avail, setAvail] = useState("");
  const [sort, setSort] = useState<Sort>("new");

  const list = useMemo(() => {
    const query = q.trim().toLowerCase();
    let next = works.filter((w) => {
      const a = artists.find((x) => x.slug === w.artistSlug);
      if (artist && w.artistSlug !== artist) return false;
      if (medium && w.medium !== medium) return false;
      if (motif && w.motif !== motif) return false;
      if (avail && w.availability !== avail) return false;
      if (query) {
        const hay = `${w.title} ${a?.name ?? ""}`.toLowerCase();
        if (!hay.includes(query)) return false;
      }
      return true;
    });
    next = [...next].sort((a, b) => {
      if (sort === "price-asc") return (a.price ?? 9_999_999) - (b.price ?? 9_999_999);
      if (sort === "price-desc") return (b.price ?? 0) - (a.price ?? 0);
      if (sort === "size") return b.widthCm * b.heightCm - a.widthCm * a.heightCm;
      return b.year - a.year;
    });
    return next;
  }, [q, artist, medium, motif, avail, sort]);

  const selectClass =
    "h-11 rounded-md border border-line bg-card px-3 text-sm text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

  const clear = () => {
    setQ("");
    setArtist("");
    setMedium("");
    setMotif("");
    setAvail("");
    setSort("new");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{t(lang, "guaranteed")}</p>
      <h1 className="mt-2 font-display text-4xl md:text-5xl">{t(lang, "navCollection")}</h1>
      <p className="mt-3 max-w-xl text-ink-soft">{t(lang, "pillarBuyText")}</p>

      <div className="mt-8 grid gap-3 md:grid-cols-6">
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t(lang, "search")}
          className="md:col-span-2"
        />
        <select className={selectClass} value={artist} onChange={(e) => setArtist(e.target.value)}>
          <option value="">{t(lang, "allArtists")}</option>
          {artists.map((a) => (
            <option key={a.slug} value={a.slug}>
              {a.name}
            </option>
          ))}
        </select>
        <select className={selectClass} value={medium} onChange={(e) => setMedium(e.target.value)}>
          <option value="">{t(lang, "allMedia")}</option>
          {(Object.keys(mediumCopy) as Medium[]).map((m) => (
            <option key={m} value={m}>
              {loc(mediumCopy[m], lang)}
            </option>
          ))}
        </select>
        <select className={selectClass} value={motif} onChange={(e) => setMotif(e.target.value)}>
          <option value="">{t(lang, "allMotifs")}</option>
          {(Object.keys(motifCopy) as Motif[]).map((m) => (
            <option key={m} value={m}>
              {loc(motifCopy[m], lang)}
            </option>
          ))}
        </select>
        <select className={selectClass} value={avail} onChange={(e) => setAvail(e.target.value)}>
          <option value="">{t(lang, "allAvailability")}</option>
          {(["available", "sold"] as Availability[]).map((a) => (
            <option key={a} value={a}>
              {t(lang, a)}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">
          {list.length} {t(lang, "results")}
        </p>
        <div className="flex items-center gap-2">
          <select className={selectClass} value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
            <option value="new">{t(lang, "sortNew")}</option>
            <option value="price-asc">{t(lang, "sortPriceAsc")}</option>
            <option value="price-desc">{t(lang, "sortPriceDesc")}</option>
            <option value="size">{t(lang, "sortSize")}</option>
          </select>
          <Button variant="ghost" size="sm" onClick={clear}>
            {t(lang, "clear")}
          </Button>
        </div>
      </div>

      {list.length === 0 ? (
        <p className="py-20 text-center text-muted">{t(lang, "noResults")}</p>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((w) => (
            <WorkCard key={w.slug} work={w} lang={lang} />
          ))}
        </div>
      )}
    </div>
  );
}
