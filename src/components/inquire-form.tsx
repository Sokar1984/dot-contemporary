import { useState, type FormEvent } from "react";
import type { InquireKind } from "@/lib/store";
import { useInquiries, useUi } from "@/lib/store";
import { t } from "@/lib/copy";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

export function InquireForm({
  kind,
  workSlug,
  planId,
  onDone,
}: {
  kind: InquireKind;
  workSlug?: string;
  planId?: string;
  onDone?: () => void;
}) {
  const lang = useUi((s) => s.lang);
  const add = useInquiries((s) => s.add);
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    add({
      kind,
      name: String(fd.get("name") || ""),
      email: String(fd.get("email") || ""),
      phone: String(fd.get("phone") || ""),
      company: String(fd.get("company") || ""),
      message: String(fd.get("message") || ""),
      workSlug,
      planId,
    });
    setSent(true);
    toast.success(t(lang, "sent"));
    onDone?.();
  }

  if (sent) {
    return <p className="font-display text-2xl text-ink">{t(lang, "sent")}</p>;
  }

  const subject =
    kind === "price"
      ? t(lang, "subjectPrice")
      : kind === "viewing"
        ? t(lang, "subjectViewing")
        : kind === "rent"
          ? t(lang, "subjectRent")
          : t(lang, "subjectGeneral");

  return (
    <form onSubmit={onSubmit} className="grid gap-4">
      <p className="font-display text-2xl">{subject}</p>
      <div className="grid gap-2">
        <Label htmlFor="name">{t(lang, "name")}</Label>
        <Input id="name" name="name" required autoComplete="name" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">{t(lang, "email")}</Label>
        <Input id="email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="phone">{t(lang, "phone")}</Label>
        <Input id="phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      {kind === "rent" && (
        <div className="grid gap-2">
          <Label htmlFor="company">{t(lang, "company")}</Label>
          <Input id="company" name="company" />
        </div>
      )}
      <div className="grid gap-2">
        <Label htmlFor="message">{t(lang, "message")}</Label>
        <Textarea id="message" name="message" required />
      </div>
      <Button type="submit">{t(lang, "send")}</Button>
    </form>
  );
}
