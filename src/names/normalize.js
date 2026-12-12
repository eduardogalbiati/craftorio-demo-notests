// Normalizes a name for greeting: a missing name becomes '', surrounding spaces are trimmed.
export function normalizeName(name) {
  return String(name ?? '').trim();
}
