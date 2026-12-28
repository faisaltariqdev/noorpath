/** Preserve the distinguishing place and course. Do not append promotional phrases. */
export function strengthenGeoTitle(title: string): string {
  const body = title.replace(/\s*[|–—-]\s*NoorPath( Academy)?\s*$/i, "").trim();
  const short = body.replace(/\s*(?:[—–-]\s*)?(?:for )?Kids (?:&|and) Adults$/i, "").trim();
  const subject = body.length + 11 <= 60 ? body : short;
  return subject + (subject.length + 19 <= 60 ? " | NoorPath Academy" : " | NoorPath");
}
