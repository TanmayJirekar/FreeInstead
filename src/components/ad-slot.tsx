import Link from "next/link";
import { adsAt, type AdPlacement } from "@/data/ads";

type AdSlotProps = {
  placement: AdPlacement;
  className?: string;
};

export function AdSlot({ placement, className = "" }: AdSlotProps) {
  const placementAds = adsAt(placement);

  if (placementAds.length === 0) {
    return null;
  }

  const compact = placement === "navbar";
  const slotClassName = [
    compact ? "max-w-32 shrink-0 sm:max-w-56" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <aside aria-label="Advertisements" className={slotClassName}>
      {placementAds.map((ad) => (
        <article
          key={ad.id}
          className={`border border-[var(--border)] bg-[var(--surface)] ${
            compact
              ? "flex items-center gap-2 rounded-lg px-2 py-1.5"
              : "rounded-xl p-4"
          }`}
        >
          <span className="shrink-0 rounded bg-[#eaeaff] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[var(--primary)]">
            Ad
          </span>
          <div className={compact ? "min-w-0" : "mt-2"}>
            <h2 className={compact ? "truncate text-xs font-bold" : "text-sm font-bold"}>
              {ad.title}
            </h2>
            {!compact && (
              <p className="mt-1 text-xs leading-5 text-[#64728e]">{ad.description}</p>
            )}
            {ad.href.startsWith("/") ? (
              <Link
                href={ad.href}
                className="mt-1 inline-block text-xs font-bold text-[var(--primary)] hover:underline"
              >
                {ad.cta}
              </Link>
            ) : (
              <a
                href={ad.href}
                className="mt-1 inline-block text-xs font-bold text-[var(--primary)] hover:underline"
                rel={ad.href.startsWith("http") ? "noopener noreferrer" : undefined}
                target={ad.href.startsWith("http") ? "_blank" : undefined}
              >
                {ad.cta}
              </a>
            )}
          </div>
        </article>
      ))}
    </aside>
  );
}
