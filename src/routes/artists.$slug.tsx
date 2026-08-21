import { createFileRoute, Link } from "@tanstack/react-router";
import { getArtist, loc, worksByArtist } from "@/data/catalog";
import { t } from "@/lib/copy";
import { useUi } from "@/lib/store";
import { WorkCard } from "@/components/work-card";

export const Route = createFileRoute("/artists/$slug")({ component: ArtistPage });

function ArtistPage() {
  const { slug } = Route.useParams();
  const lang = useUi((s) => s.lang);
  const artist = getArtist(slug);
  const list = worksByArtist(slug);

  if (!artist) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <Link to="/artists" className="underline">
          {t(lang, "navArtists")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
        {artist.generation === "young" ? t(lang, "generationYoung") : t(lang, "generationEstablished")}
      </p>
      <h1 className="mt-2 font-display text-5xl">
        {artist.name}
        {artist.born ? <span className="text-muted"> · {artist.born}</span> : null}
      </h1>
      <p className="mt-6 max-w-2xl text-ink-soft">{loc(artist.bio, lang)}</p>
      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((w) => (
          <WorkCard key={w.slug} work={w} lang={lang} />
        ))}
      </div>
      {list.length === 0 && <p className="mt-10 text-muted">{t(lang, "noResults")}</p>}
    </div>
  );
}
