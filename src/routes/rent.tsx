import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { loc, rentalPlans, rentableWorks } from "@/data/catalog";
import { t } from "@/lib/copy";
import { formatPrice } from "@/lib/format";
import { useUi } from "@/lib/store";
import { assetUrl } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { InquireForm } from "@/components/inquire-form";
import { WorkCard } from "@/components/work-card";

export const Route = createFileRoute("/rent")({ component: RentPage });

function RentPage() {
  const lang = useUi((s) => s.lang);
  const [plan, setPlan] = useState<string | null>(null);
  const sample = rentableWorks();

  const steps = lang === "sk"
    ? [
        { n: "01", t: "Rozhovor", d: "Povieme si o priestore, značke a tom, čo má dielo v kancelárii robiť." },
        { n: "02", t: "Výber", d: "Kurátorka pripraví návrh z kolekcie — na stenu, nie z katalógu naslepo." },
        { n: "03", t: "Inštalácia", d: "Dovoz, zavesenie, popisky. Jednorazovo 80 € bez DPH." },
        { n: "04", t: "Obmena", d: "Dielo ostáva vaše na čas zmluvy. Premium meníme raz ročne." },
      ]
    : [
        { n: "01", t: "Conversation", d: "We talk about the rooms, the brand, and what the work should do in the office." },
        { n: "02", t: "Selection", d: "A curator prepares a proposal from the collection — for the wall, not from a blind catalogue." },
        { n: "03", t: "Install", d: "Delivery, hanging, labels. €80 excl. VAT, once." },
        { n: "04", t: "Rotation", d: "The work stays for the contract term. Premium rotates once a year." },
      ];

  return (
    <div>
      <section className="relative">
        <img src={assetUrl("/images/rental.jpg")} alt="" className="h-[42vh] min-h-[240px] w-full object-cover" />
      </section>
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">{t(lang, "forCompanies")}</p>
        <h1 className="mt-2 max-w-3xl font-display text-4xl md:text-6xl">{t(lang, "pillarRent")}</h1>
        <p className="mt-5 max-w-2xl text-ink-soft">{t(lang, "rentalLead")}</p>
        <p className="mt-2 text-sm text-muted">{t(lang, "exclVat")}</p>

        <h2 className="mt-16 font-display text-3xl">{t(lang, "howItWorks")}</h2>
        <ol className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <li key={s.n} className="border-t border-line pt-4">
              <p className="text-xs text-muted">{s.n}</p>
              <p className="mt-2 font-display text-xl">{s.t}</p>
              <p className="mt-2 text-sm text-ink-soft">{s.d}</p>
            </li>
          ))}
        </ol>

        <h2 className="mt-16 font-display text-3xl">{t(lang, "packages")}</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {rentalPlans.map((p) => (
            <article key={p.id} className="flex flex-col rounded-xl border border-line bg-card p-6 shadow-[var(--shadow-border)]">
              <h3 className="font-display text-2xl">{loc(p.name, lang)}</h3>
              <p className="mt-2 font-display text-3xl tabular-nums">
                {formatPrice(p.priceMonth, lang)}
                <span className="text-base text-muted"> / {t(lang, "fromMonth")}</span>
              </p>
              <p className="mt-1 text-sm text-muted">{loc(p.works, lang)}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm text-ink-soft">
                {p.points.map((pt) => (
                  <li key={pt.sk}>{loc(pt, lang)}</li>
                ))}
              </ul>
              <Button className="mt-6" onClick={() => setPlan(p.id)}>
                {t(lang, "inquire")}
              </Button>
            </article>
          ))}
        </div>

        <h2 className="mt-16 font-display text-3xl">{t(lang, "wall")}</h2>
        <p className="mt-2 text-sm text-muted">
          {lang === "sk"
            ? "Diela označené na prenájom z aktuálnej kolekcie."
            : "Works currently flagged for rental from the collection."}
        </p>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {sample.map((w) => (
            <WorkCard key={w.slug} work={w} lang={lang} />
          ))}
        </div>
      </div>
      <Dialog open={plan !== null} onOpenChange={(v) => !v && setPlan(null)}>
        <DialogContent>
          {plan && <InquireForm kind="rent" planId={plan} onDone={() => setPlan(null)} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
