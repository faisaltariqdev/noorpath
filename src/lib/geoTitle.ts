/**
 * Geo page titles: keep the keyword-first part, then add "Free Trial" and the full brand
 * name when it fits in ~65 characters (about what Google shows before truncating).
 */
const MAX = 65;

export function strengthenGeoTitle(title: string): string {
  const body = title.replace(/\s*[|–—-]\s*NoorPath( Academy)?\s*$/i, "").trim();
  if (/free trial/i.test(body)) {
    const withBrand = `${body} | NoorPath Academy`;
    return withBrand.length <= MAX ? withBrand : title;
  }
  const withTrial = `${body} — Free Trial | NoorPath Academy`;
  if (withTrial.length <= MAX) return withTrial;
  const withBrand = `${body} | NoorPath Academy`;
  return withBrand.length <= MAX ? withBrand : title;
}
