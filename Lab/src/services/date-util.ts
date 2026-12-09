/**
 * Spring renvoie les dates en UTC ("2026-01-09T23:00:00.000Z" = 10/01 minuit à Tunis).
 * Convertit en "yyyy-MM-dd" (heure locale) pour un champ <input type="date">.
 */
export function toInputDate(value?: string | null): string | null {
  if (!value) return null;
  const d = new Date(value);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mm}-${dd}`;
}
