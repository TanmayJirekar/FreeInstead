import { adsAt, hasAdsAtAnyOf } from "@/data/ads";
import { AdSlot } from "@/components/ad-slot";
import type { ReactNode } from "react";

type AdFrameProps = {
  children: ReactNode;
};

export function AdFrame({ children }: AdFrameProps) {
  const hasLeftAds = adsAt("left").length > 0;
  const hasRightAds = adsAt("right").length > 0;
  const hasBottomAds = hasAdsAtAnyOf(["bottom-left", "bottom-right"]);
  const sideColumns =
    hasLeftAds && hasRightAds
      ? "xl:grid-cols-[minmax(0,1fr)_minmax(0,72rem)_minmax(0,1fr)]"
      : hasLeftAds
        ? "xl:grid-cols-[minmax(0,1fr)_minmax(0,72rem)]"
        : hasRightAds
          ? "xl:grid-cols-[minmax(0,72rem)_minmax(0,1fr)]"
          : "xl:grid-cols-1";

  return (
    <>
      <div className={`mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 ${sideColumns}`}>
        <AdSlot placement="left" className="order-2 px-5 py-2 xl:order-1 xl:px-4 xl:pt-8" />
        <div className="order-1 min-w-0 xl:order-2">{children}</div>
        <AdSlot placement="right" className="order-3 px-5 py-2 xl:px-4 xl:pt-8" />
      </div>
      {hasBottomAds && (
        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-2 items-start gap-4 px-5 pb-6">
          <AdSlot placement="bottom-left" />
          <AdSlot placement="bottom-right" className="justify-self-end" />
        </div>
      )}
    </>
  );
}
