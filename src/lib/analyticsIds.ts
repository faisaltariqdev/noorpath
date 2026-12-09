/** Google tag IDs shared by the consent loader and lead tracking. */
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID ?? "G-CTEG1YPKCT";
export const GOOGLE_ADS_ID = "AW-18212142815";

/**
 * Google Ads conversion label for trial requests (the part after the slash in
 * "AW-18212142815/XXXX"). Set NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL at build time
 * once the owner creates the conversion action; until then no Ads conversion is sent.
 */
export const GOOGLE_ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? "";
