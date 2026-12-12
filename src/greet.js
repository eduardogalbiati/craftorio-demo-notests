import { normalizeName } from './names/normalize.js';

// Greets a person by the time of day; the name is trimmed and a missing, empty or blank
// name greets "mundo". Throws a RangeError when the hour is outside 0-23.
export function greet(name, hour) {
  if (hour < 0 || hour > 23) throw new RangeError('hour must be 0-23');
  const who = normalizeName(name) || 'mundo';
  if (hour < 12) return `Bom dia, ${who}!`;
  if (hour < 18) return `Boa tarde, ${who}!`;
  return `Boa noite, ${who}!`;
}
