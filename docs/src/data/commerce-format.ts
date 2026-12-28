/** Pure display helpers shared by the commerce compositions. No conversion or rounding rules here:
    the caller owns every amount. */
const tag = (locale: string) => (locale === 'tr' ? 'tr-TR' : 'en-US');

/** An amount in the reader's format, or null when there is no usable number. */
export function formatMoney(
  amount: unknown,
  currency: string | undefined,
  locale: string,
  options: Intl.NumberFormatOptions = {},
): string | null {
  if (typeof amount !== 'number' || !Number.isFinite(amount)) return null;
  const known = !!currency && /^[a-z]{3}$/i.test(currency);
  const text = new Intl.NumberFormat(tag(locale), {
    ...options,
    ...(known ? { style: 'currency', currency } : {}),
  }).format(amount);
  // An unregistered unit such as "points" stays readable beside the number.
  return currency && !known ? `${text} ${currency}` : text;
}

/** A date in the reader's format, or null for an invalid one. */
export function formatWhen(
  value: string | number | Date | null | undefined,
  locale: string,
  options: Intl.DateTimeFormatOptions = { dateStyle: 'medium' },
): string | null {
  if (value === null || value === undefined || value === '') return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? null
    : new Intl.DateTimeFormat(tag(locale), options).format(date);
}
