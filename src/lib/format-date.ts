/** "Jul 2, 2026" */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

/** "2026-07-02", for `<time datetime>` and structured data. */
export function isoDate(date: Date): string {
  return date.toISOString().split('T')[0]!;
}
