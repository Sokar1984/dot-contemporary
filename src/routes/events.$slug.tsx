import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { getEvent, loc } from "@/data/catalog";
import { t } from "@/lib/copy";
import { formatDate, formatPrice } from "@/lib/format";
import { useUi } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { InquireForm } from "@/components/inquire-form";

export const Route = createFileRoute("/events/$slug")({ component: EventPage });

function EventPage() {
  const { slug } = Route.useParams();
  const lang = useUi((s) => s.lang);
  const event = getEvent(slug);
  const [open, setOpen] = useState(false);

  if (!event) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20">
        <Link to="/events" className="underline">
          {t(lang, "navEvents")}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6">
      <img src={event.image} alt="" className="work-frame mb-8 aspect-[16/10] w-full object-cover" />
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{event.kind}</p>
      <h1 className="mt-2 font-display text-4xl">{loc(event.title, lang)}</h1>
      <p className="mt-3 text-sm text-muted">
        {formatDate(event.date, lang)} · {event.time}
        <br />
        {loc(event.venue, lang)}
      </p>
      {event.priceFrom != null && (
        <p className="mt-3 font-display text-2xl tabular-nums">
          {formatPrice(event.priceFrom, lang)}
          {event.priceTo ? ` – ${formatPrice(event.priceTo, lang)}` : ""}
        </p>
      )}
      <p className="mt-6 text-lg text-ink-soft">{loc(event.body, lang)}</p>
      {event.ticketable && (
        <Button className="mt-8" onClick={() => setOpen(true)}>
          {t(lang, "ticket")}
        </Button>
      )}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <InquireForm kind="ticket" onDone={() => setOpen(false)} />
        </DialogContent>
      </Dialog>
    </div>
  );
}
