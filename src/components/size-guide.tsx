import type { Lang, Work } from "@/data/catalog";
import { t } from "@/lib/copy";

const FIGURE_CM = 170;

export function SizeGuide({ work, lang }: { work: Work; lang: Lang }) {
  const maxPx = 220;
  const scale = maxPx / Math.max(work.heightCm, FIGURE_CM);
  const figH = FIGURE_CM * scale;
  const workH = work.heightCm * scale;
  const workW = work.widthCm * scale;

  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-[0.14em] text-muted">{t(lang, "sizeGuide")}</p>
      <p className="mt-1 text-sm text-muted">{t(lang, "sizeGuideHint")}</p>
      <div className="mt-4 flex items-end gap-6" style={{ minHeight: maxPx }}>
        <svg width="36" height={figH} viewBox="0 0 36 170" aria-hidden className="text-ink-soft">
          <circle cx="18" cy="14" r="10" fill="currentColor" opacity="0.85" />
          <rect x="14" y="26" width="8" height="52" rx="3" fill="currentColor" opacity="0.85" />
          <rect x="6" y="32" width="8" height="36" rx="3" fill="currentColor" opacity="0.55" />
          <rect x="22" y="32" width="8" height="36" rx="3" fill="currentColor" opacity="0.55" />
          <rect x="10" y="78" width="7" height="70" rx="3" fill="currentColor" opacity="0.85" />
          <rect x="19" y="78" width="7" height="70" rx="3" fill="currentColor" opacity="0.85" />
        </svg>
        <div
          className="border border-ink/40 bg-cover bg-center"
          style={{
            width: Math.max(workW, 12),
            height: Math.max(workH, 12),
            backgroundImage: `url(${work.image})`,
          }}
          title={`${work.widthCm} × ${work.heightCm} cm`}
        />
      </div>
      <p className="mt-2 text-xs text-muted">
        170 cm · {work.widthCm} × {work.heightCm} cm
      </p>
    </div>
  );
}
