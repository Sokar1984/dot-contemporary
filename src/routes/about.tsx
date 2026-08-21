import { createFileRoute, Link } from "@tanstack/react-router";
import { loc, team } from "@/data/catalog";
import { t } from "@/lib/copy";
import { useUi } from "@/lib/store";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/about")({ component: AboutPage });

function AboutPage() {
  const lang = useUi((s) => s.lang);
  const story =
    lang === "sk"
      ? [
          "DOT. Contemporary Art Gallery založila Zuzana Danková v roku 2015. Od roku 2016 predáva originály aj online — najprv ako Artbase, dnes ako jednu značku s galériou a prenájmom.",
          "Zameriavame sa na autorky a autorov mladej a strednej generácie, ktorí majú pred sebou rast. Predaj je prvý, s certifikátom originality. Galéria diela doručí a pri neskoršom zhodnotení vie byť nápomocná.",
          "Výstavný program beží v Jurkovičovej teplárni na Bottovej 1. Prenájom umenia do firiem je samostatná služba s kurátorským výberom, inštaláciou a obmenou.",
        ]
      : [
          "DOT. Contemporary Art Gallery was founded by Zuzana Danková in 2015. Since 2016 originals have also been sold online — first as Artbase, now as one brand with the gallery and the rental service.",
          "We focus on young and mid-career artists with room to grow. Sales are first-market, with a certificate of authenticity. The gallery delivers, and can help with later valuation.",
          "The exhibition programme runs at the Jurkovič Heating Plant on Bottova 1. Corporate rental is a separate service with curatorial selection, install and rotation.",
        ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <h1 className="font-display text-4xl md:text-5xl">{t(lang, "whatIs")}</h1>
      <div className="mt-8 space-y-4 text-lg text-ink-soft">
        {story.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link to="/collection">{t(lang, "navCollection")}</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/rent">{t(lang, "navRent")}</Link>
        </Button>
      </div>
      <h2 className="mt-16 font-display text-3xl">{t(lang, "team")}</h2>
      <ul className="mt-8 space-y-10">
        {team.map((m) => (
          <li key={m.name} className="border-t border-line pt-6">
            <p className="font-display text-2xl">{m.name}</p>
            <p className="text-sm text-muted">{loc(m.role, lang)}</p>
            <p className="mt-3 text-ink-soft">{loc(m.bio, lang)}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
