/** Canonical public site identity for metadata, sitemap, and GEO assets. */

export const SITE_NAME = "FareShare";

export const DEFAULT_TITLE =
  "FareShare — Split Life's Costs. Effortlessly. | Made in Canada";

export const DEFAULT_DESCRIPTION =
  "Canadian-first bill splitting: scan receipts, review and save line items, assign shares, and settle with Interac. Built in Ontario for households that need clear CAD totals and tax-line review.";

/** Short, citation-ready definition for GEO and structured data. */
export const BRAND_DEFINITION =
  "FareShare is a Canadian-built bill-splitting app that scans receipts, extracts line items, lets people review and save them, assign shares, and track settlement — designed for Canadian households. FareShare does not move money.";

export const BRAND_TAGLINE = "Split life's costs. Effortlessly.";

export const DEFAULT_KEYWORDS = [
  "bill splitting",
  "receipt scanner",
  "expense sharing",
  "roommate expenses",
  "itemized bill split",
  "FareShare",
  "Canadian bill splitting",
  "HST receipt split",
  "PIPEDA privacy",
  "Ontario expense app",
  "split grocery receipt Canada",
] as const;

/** Geo metadata for Canadian audience intent (original; not copied from other sites). */
export const GEO_REGION = "CA-ON";
export const GEO_COUNTRY = "CA";
export const OG_LOCALE = "en_CA";

export function getSiteUrl(): string {
  const configured =
    process.env.SHOWCASE_SITE_URL?.trim() ??
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ??
    process.env.APP_BASE_URL?.trim();

  if (configured) {
    return configured.replace(/\/$/, "");
  }

  if (process.env.NODE_ENV === "production") {
    return "https://fareshare.app";
  }

  const port = process.env.PORT?.trim() || "3000";
  return `http://localhost:${port}`;
}

export function absoluteUrl(path = "/"): string {
  const base = getSiteUrl();
  if (!path || path === "/") {
    return `${base}/`;
  }
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
