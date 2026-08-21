import { createFileRoute } from "@tanstack/react-router";
import { GALLERY, loc } from "@/data/catalog";
import { t } from "@/lib/copy";
import { useUi } from "@/lib/store";
import { InquireForm } from "@/components/inquire-form";

export const Route = createFileRoute("/contact")({ component: ContactPage });

function ContactPage() {
  const lang = useUi((s) => s.lang);
  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 md:grid-cols-2 md:px-6">
      <div>
        <h1 className="font-display text-4xl md:text-5xl">{t(lang, "navContact")}</h1>
        <p className="mt-6 text-lg">
          {GALLERY.full}
          <br />
          {loc(GALLERY.address, lang)}
        </p>
        <p className="mt-4">
          <a className="underline underline-offset-4" href={GALLERY.phoneHref}>
            {GALLERY.phone}
          </a>
          <br />
          <a className="underline underline-offset-4" href={`mailto:${GALLERY.email}`}>
            {GALLERY.email}
          </a>
        </p>
        <p className="mt-4 text-sm text-muted">{loc(GALLERY.hours, lang)}</p>
        <div className="mt-10 text-sm text-ink-soft">
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{t(lang, "invoice")}</p>
          <p className="mt-2">
            {GALLERY.company}
            <br />
            IČO {GALLERY.ico}
            <br />
            DIČ {GALLERY.dic}
            <br />
            IČ DPH {GALLERY.icDph}
            <br />
            IBAN {GALLERY.iban}
          </p>
        </div>
      </div>
      <InquireForm kind="general" />
    </div>
  );
}
