import { createFileRoute } from "@tanstack/react-router";
import { GALLERY } from "@/data/catalog";
import { t } from "@/lib/copy";
import { useUi } from "@/lib/store";

export const Route = createFileRoute("/terms")({ component: TermsPage });

function TermsPage() {
  const lang = useUi((s) => s.lang);
  const blocks =
    lang === "sk"
      ? [
          ["Predávajúci", `${GALLERY.company}, IČO ${GALLERY.ico}, DIČ ${GALLERY.dic}, IČ DPH ${GALLERY.icDph}.`],
          ["Ceny", "Ceny diel na webe sú s DPH. Prenájom je uvedený bez DPH. Predávajúci je platiteľ DPH."],
          ["Objednávka", "Zmluva vzniká potvrdením objednávky galériou. V tejto ukážke sa objednávky neodosielajú."],
          ["Platba", `Iba bankový prevod na ${GALLERY.iban} s variabilným symbolom. Tovar sa odosiela po pripísaní platby.`],
          ["Doručenie", "Bratislava zdarma. Slovensko — poštovné podľa typu diela, oznámené pred potvrdením. Zvyčajne do 7 dní, najneskôr 30."],
          ["Odstúpenie", "14 dní od prevzatia, tovar nepoužitý. Neplatí pre diela na mieru. Záruka 24 mesiacov."],
          ["Osobné údaje", `Spracovanie podľa GDPR. Kontakt ${GALLERY.email}.`],
        ]
      : [
          ["Seller", `${GALLERY.company}, ID ${GALLERY.ico}, VAT ${GALLERY.icDph}.`],
          ["Prices", "Artwork prices include VAT. Rental is listed excl. VAT. The seller is VAT registered."],
          ["Order", "The contract is formed when the gallery confirms the order. In this preview, orders are not sent."],
          ["Payment", `Bank transfer only to ${GALLERY.iban} with a variable symbol. Goods ship after payment clears.`],
          ["Delivery", "Bratislava free. Slovakia — postage by work type, quoted before confirmation. Usually within 7 days, at most 30."],
          ["Withdrawal", "14 days from receipt, unused goods. Not for made-to-order works. 24-month warranty."],
          ["Privacy", `Processed under GDPR. Contact ${GALLERY.email}.`],
        ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <h1 className="font-display text-4xl">{t(lang, "terms")}</h1>
      <dl className="mt-10 space-y-8">
        {blocks.map(([h, b]) => (
          <div key={h}>
            <dt className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{h}</dt>
            <dd className="mt-2 text-ink-soft">{b}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
