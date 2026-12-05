import { formatPaise } from "@/lib/format";

/** WI-028: the original price is shown only when it is set and higher than the selling price. */
export function compareAt(pricePaise: number, compareAtPricePaise: number | null | undefined) {
  return pricePaise > 0 && compareAtPricePaise && compareAtPricePaise > pricePaise ? compareAtPricePaise : null;
}

export function percentOff(pricePaise: number, compareAtPricePaise: number) {
  return Math.round(((compareAtPricePaise - pricePaise) / compareAtPricePaise) * 100);
}

/** Selling price with the original price struck through beside it, and the saving. */
export function Price({
  pricePaise,
  compareAtPricePaise,
  currency = "INR",
  size = "lg",
  showOff = true,
}: {
  pricePaise: number;
  compareAtPricePaise?: number | null;
  currency?: string;
  size?: "sm" | "lg" | "xl";
  showOff?: boolean;
}) {
  const was = compareAt(pricePaise, compareAtPricePaise);
  const main = { sm: "text-base", lg: "text-xl", xl: "text-3xl" }[size];
  return (
    <span className="inline-flex flex-wrap items-baseline gap-x-2">
      <span className={`${main} font-bold text-slate-900`}>
        {pricePaise === 0 ? "Free" : formatPaise(pricePaise, currency)}
      </span>
      {was && (
        <>
          <s className="text-sm font-normal text-slate-500">
            <span className="sr-only">Original price </span>
            {formatPaise(was, currency)}
          </s>
          {showOff && (
            <span className="text-xs font-semibold text-emerald-700">{percentOff(pricePaise, was)}% off</span>
          )}
        </>
      )}
    </span>
  );
}
