import { createFileRoute, Link } from "@tanstack/react-router";
import { artists, loc, worksByArtist } from "@/data/catalog";
import { t } from "@/lib/copy";
import { useUi } from "@/lib/store";

export const Route = createFileRoute("/artists")({ component: ArtistsPage });

function ArtistsPage() {
  const lang = useUi((s) => s.lang);
  const groups = {
    young: artists.filter((a) => a.generation === "young"),
    established: artists.filter((a) => a.generation === "established"),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <h1 className="font-display text-4xl md:text-5xl">{t(lang, "navArtists")}</h1>
      <p className="mt-3 max-w-xl text-ink-soft">{t(lang, "pillarBuyText")}</p>
      {(["young", "established"] as const).map((g) => (
        <section key={g} className="mt-12">
          <h2 className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
            {g === "young" ? t(lang, "generationYoung") : t(lang, "generationEstablished")}
          </h2>
          <ul className="mt-6 divide-y divide-line border-y border-line">
            {groups[g].map((a) => {
              const n = worksByArtist(a.slug).length;
              const thumb = worksByArtist(a.slug)[0];
              return (
                <li key={a.slug}>
                  <Link
                    to="/artists/$slug"
                    params={{ slug: a.slug }}
                    className="flex items-center gap-4 py-4 hover:bg-paper-2/60"
                  >
                    {thumb ? (
                      <img src={thumb.image} alt="" className="size-16 object-cover" />
                    ) : (
                      <div className="size-16 bg-paper-2" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-display text-xl">{a.name}</p>
                      <p className="truncate text-sm text-muted">{loc(a.bio, lang)}</p>
                    </div>
                    <p className="shrink-0 text-sm tabular-nums text-muted">
                      {n} {t(lang, "results")}
                    </p>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}
