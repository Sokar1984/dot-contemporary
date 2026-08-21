import { Link } from "@tanstack/react-router";
import { Logo } from "@/components/logo";
import { GALLERY, loc } from "@/data/catalog";
import { t } from "@/lib/copy";
import { useUi } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

export function Footer() {
  const lang = useUi((s) => s.lang);

  return (
    <footer className="mt-auto border-t border-line bg-paper-2">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4 md:px-6">
        <div className="md:col-span-2">
          <Logo size="lg" />
          <p className="mt-4 max-w-md text-sm text-ink-soft">{t(lang, "heroLead")}</p>
          <form
            className="mt-6 flex max-w-sm gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              toast.success(t(lang, "sent"));
              e.currentTarget.reset();
            }}
          >
            <Input type="email" required placeholder={t(lang, "email")} aria-label={t(lang, "email")} />
            <Button type="submit" size="sm" className="h-11">
              {t(lang, "subscribe")}
            </Button>
          </form>
          <p className="mt-2 text-xs text-muted">{t(lang, "newsletterHint")}</p>
        </div>
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{t(lang, "visitUs")}</p>
          <p className="mt-3 text-sm">
            {GALLERY.full}
            <br />
            {loc(GALLERY.address, lang)}
            <br />
            {GALLERY.phone}
            <br />
            {GALLERY.email}
          </p>
          <p className="mt-3 text-sm text-muted">{loc(GALLERY.hours, lang)}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link to="/collection" className="hover:underline">
            {t(lang, "navCollection")}
          </Link>
          <Link to="/rent" className="hover:underline">
            {t(lang, "navRent")}
          </Link>
          <Link to="/exhibitions" className="hover:underline">
            {t(lang, "navExhibitions")}
          </Link>
          <Link to="/catalogs" className="hover:underline">
            {t(lang, "catalogs")}
          </Link>
          <Link to="/terms" className="hover:underline">
            {t(lang, "terms")}
          </Link>
          <Link to="/contact" className="hover:underline">
            {t(lang, "navContact")}
          </Link>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted md:px-6">{t(lang, "demoFoot")}</p>
      </div>
    </footer>
  );
}
