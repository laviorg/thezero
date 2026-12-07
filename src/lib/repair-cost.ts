/** Simple comparison, in centavos, using the reader's own costs and estimates. */
export function monthlyUseCost(cents: number, months: number) {
  if (!Number.isSafeInteger(cents) || cents < 0 || !Number.isSafeInteger(months) || months < 1 || months > 120) return null;
  return Math.round(cents / months);
}

export function brlToCents(raw: string) {
  const value = raw.trim();
  // Accept an ungrouped integer, or at most two decimals separated by comma or dot.
  const m = /^(\d{1,8})(?:[,.](\d{1,2}))?$/.exec(value);
  return m ? Number(m[1]) * 100 + Number((m[2] ?? "").padEnd(2, "0")) : null;
}
