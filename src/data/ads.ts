export type AdPlacement = "navbar" | "left" | "right" | "bottom-left" | "bottom-right";

export type AdDetails = {
  id: string;
  placement: AdPlacement;
  title: string;
  description: string;
  href: string;
  cta: string;
};

export const ads: AdDetails[] = [
  {
    id: "advertise-here",
    placement: "navbar",
    title: "Advertise on freeInstead",
    description: "Want to reach people looking for useful free tools? Get in touch about placing your ad here.",
    href: "/contact",
    cta: "Contact us",
  },
];

export function adsAt(placement: AdPlacement) {
  return ads.filter(
    (ad) =>
      ad.placement === placement &&
      ad.title.trim() &&
      ad.description.trim() &&
      ad.href.trim() &&
      ad.cta.trim(),
  );
}

export function hasAdsAtAnyOf(placements: AdPlacement[]) {
  return placements.some((placement) => adsAt(placement).length > 0);
}
