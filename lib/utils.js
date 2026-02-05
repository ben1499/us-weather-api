export function tempCtoF(tempC) {
  if (!tempC) return null;
  return Number((tempC * 1.8 + 32).toFixed(2));
}