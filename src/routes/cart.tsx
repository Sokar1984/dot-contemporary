import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { GALLERY, getArtist, getWork } from "@/data/catalog";
import { t } from "@/lib/copy";
import { formatPrice } from "@/lib/format";
import { useCart, useOrders, useUi } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export const Route = createFileRoute("/cart")({ component: CartPage });

function CartPage() {
  const lang = useUi((s) => s.lang);
  const items = useCart((s) => s.items);
  const remove = useCart((s) => s.remove);
  const clear = useCart((s) => s.clear);
  const place = useOrders((s) => s.place);
  const [done, setDone] = useState<string | null>(null);

  const rows = items
    .map((i) => {
      const work = getWork(i.slug);
      if (!work) return null;
      return { work, artist: getArtist(work.artistSlug) };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null && x.work.price != null && x.work.availability === "available");

  const total = rows.reduce((s, r) => s + (r.work.price ?? 0), 0);

  if (done) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16">
        <h1 className="font-display text-4xl">{t(lang, "orderSuccess")}</h1>
        <p className="mt-3 text-sm text-muted">
          {lang === "sk" ? "Číslo objednávky" : "Order number"} {done}
        </p>
        <p className="mt-6 text-ink-soft">{t(lang, "orderNote")}</p>
        <p className="mt-6 text-sm">
          {t(lang, "payByTransfer")}
          <br />
          {GALLERY.company}
          <br />
          IBAN {GALLERY.iban}
          <br />
          VS {done.replace("DOT-", "")}
        </p>
        <p className="mt-4 text-sm text-muted">{t(lang, "ibanHint")}</p>
        <Button asChild className="mt-8">
          <Link to="/collection">{t(lang, "continueShopping")}</Link>
        </Button>
      </div>
    );
  }

  if (rows.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <h1 className="font-display text-4xl">{t(lang, "navCart")}</h1>
        <p className="mt-4 text-ink-soft">{t(lang, "emptyCart")}</p>
        <Button asChild className="mt-8">
          <Link to="/collection">{t(lang, "backToShop")}</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-12 px-4 py-12 lg:grid-cols-[1.1fr_0.9fr] md:px-6">
      <div>
        <h1 className="font-display text-4xl">{t(lang, "navCart")}</h1>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {rows.map(({ work, artist }) => (
            <li key={work.slug} className="flex gap-4 py-4">
              <img src={work.image} alt="" className="size-24 object-cover" />
              <div className="min-w-0 flex-1">
                <p className="text-sm">{artist?.name}</p>
                <p className="font-display text-xl">{work.title}</p>
                <p className="text-sm tabular-nums">{formatPrice(work.price ?? 0, lang)}</p>
              </div>
              <Button variant="ghost" size="sm" onClick={() => remove(work.slug)}>
                {t(lang, "remove")}
              </Button>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between text-lg">
          <span>{t(lang, "total")}</span>
          <span className="tabular-nums">{formatPrice(total, lang)}</span>
        </div>
      </div>
      <form
        className="grid gap-4 rounded-xl border border-line bg-card p-6 shadow-[var(--shadow-border)]"
        onSubmit={(e) => {
          e.preventDefault();
          const fd = new FormData(e.currentTarget);
          const order = place({
            name: String(fd.get("name") || ""),
            email: String(fd.get("email") || ""),
            phone: String(fd.get("phone") || ""),
            address: String(fd.get("address") || ""),
            note: String(fd.get("note") || ""),
            slugs: rows.map((r) => r.work.slug),
            total,
          });
          clear();
          setDone(order.id);
        }}
      >
        <p className="text-sm text-muted">{t(lang, "orderNote")}</p>
        <div className="grid gap-2">
          <Label htmlFor="c-name">{t(lang, "name")}</Label>
          <Input id="c-name" name="name" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-email">{t(lang, "email")}</Label>
          <Input id="c-email" name="email" type="email" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-phone">{t(lang, "phone")}</Label>
          <Input id="c-phone" name="phone" type="tel" />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-address">{t(lang, "address")}</Label>
          <Textarea id="c-address" name="address" required />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="c-note">{t(lang, "message")}</Label>
          <Textarea id="c-note" name="note" />
        </div>
        <Button type="submit">{t(lang, "checkout")}</Button>
        <p className="text-xs text-muted">{t(lang, "payByTransfer")}</p>
      </form>
    </div>
  );
}
