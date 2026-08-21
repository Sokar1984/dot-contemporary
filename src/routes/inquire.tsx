import { createFileRoute } from "@tanstack/react-router";
import { InquireForm } from "@/components/inquire-form";
import { t } from "@/lib/copy";
import { useUi } from "@/lib/store";
import type { InquireKind } from "@/lib/store";

export const Route = createFileRoute("/inquire")({
  validateSearch: (s: Record<string, unknown>): { work?: string; kind: InquireKind } => ({
    work: typeof s.work === "string" ? s.work : undefined,
    kind: s.kind === "price" || s.kind === "viewing" || s.kind === "rent" ? s.kind : "general",
  }),
  component: InquirePage,
});

function InquirePage() {
  const { work, kind } = Route.useSearch();
  const lang = useUi((s) => s.lang);
  return (
    <div className="mx-auto max-w-lg px-4 py-12 md:px-6">
      <h1 className="mb-8 font-display text-4xl">{t(lang, "inquire")}</h1>
      <InquireForm kind={kind} workSlug={work} />
    </div>
  );
}
