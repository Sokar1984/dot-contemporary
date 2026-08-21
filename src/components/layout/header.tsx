import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import { t } from "@/lib/copy";
import { useCart, useUi } from "@/lib/store";
import { cn } from "@/lib/utils";

const links = [
  { to: "/collection" as const, key: "navCollection" },
  { to: "/rent" as const, key: "navRent" },
  { to: "/exhibitions" as const, key: "navExhibitions" },
  { to: "/events" as const, key: "navEvents" },
  { to: "/artists" as const, key: "navArtists" },
  { to: "/about" as const, key: "navAbout" },
  { to: "/contact" as const, key: "navContact" },
] as const;

export function Header() {
  const lang = useUi((s) => s.lang);
  const setLang = useUi((s) => s.setLang);
  const count = useCart((s) => s.items.length);
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 md:h-[4.5rem] md:px-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)} aria-label="Menu">
            <Menu />
          </Button>
          <Logo />
        </div>
        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              className="text-sm text-ink-soft transition-opacity hover:opacity-70 [&.active]:text-ink [&.active]:underline [&.active]:underline-offset-8"
            >
              {t(lang, l.key)}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="font-medium tracking-[0.12em]"
            onClick={() => setLang(lang === "sk" ? "en" : "sk")}
          >
            {lang === "sk" ? "EN" : "SK"}
          </Button>
          <Link to="/cart" className="relative inline-flex size-11 items-center justify-center">
            <ShoppingBag className="size-5" />
            {count > 0 && (
              <span className="absolute right-1.5 top-1.5 flex size-4 items-center justify-center rounded-full bg-ink text-[10px] text-paper tabular-nums">
                {count}
              </span>
            )}
            <span className="sr-only">{t(lang, "navCart")}</span>
          </Link>
        </div>
      </div>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="pt-14">
          <Logo className="mb-8" />
          <nav className="flex flex-col gap-1">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={cn("flex h-12 items-center text-lg text-ink")}
              >
                {t(lang, l.key)}
              </Link>
            ))}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  );
}
