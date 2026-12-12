// Greets a person by the time of day; a missing, empty or blank name greets "mundo".
export function greet(name, hour) {
  const who = String(name ?? '').trim() === '' ? 'mundo' : name;
  if (hour < 12) return `Bom dia, ${who}!`;
  if (hour < 18) return `Boa tarde, ${who}!`;
  return `Boa noite, ${who}!`;
}
