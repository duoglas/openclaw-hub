// Only explicit edition notices qualify. An older publication date alone is not a backfill.
export const isBackfill = (body: string) =>
  /^\s*>\s*(?:(?:本期为)?历史补录|Archive backfill:|Historical edition and correction:)/i.test(body);
