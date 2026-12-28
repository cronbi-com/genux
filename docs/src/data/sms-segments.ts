export type SmsMeasure = Readonly<{
  encoding: 'GSM-7' | 'Unicode';
  /** Counted units: GSM-7 extension characters and Unicode surrogate pairs take two. */
  units: number;
  segments: number;
  /** Units one message part can hold at this length. */
  perSegment: number;
  remaining: number;
}>;

const basic = new Set(
  '@£$¥èéùìòÇ\nØø\rÅåΔ_ΦΓΛΩΠΨΣΘΞÆæßÉ !"#¤%&\'()*+,-./0123456789:;<=>?¡ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÑÜ§¿abcdefghijklmnopqrstuvwxyzäöñüà',
);
const extended = new Set('\f^{}\\[~]|€');

/** How many SMS a finished text needs. A two-unit character never splits across two parts. */
export function measureSms(text: string): SmsMeasure {
  const characters = Array.from(text);
  const gsm = characters.every(character => basic.has(character) || extended.has(character));
  const sizes = characters.map(character =>
    gsm ? (extended.has(character) ? 2 : 1) : character.length,
  );
  const units = sizes.reduce((total, size) => total + size, 0);
  const encoding = gsm ? 'GSM-7' : 'Unicode';
  const single = gsm ? 160 : 70;
  if (units <= single)
    return {
      encoding,
      units,
      segments: units ? 1 : 0,
      perSegment: single,
      remaining: single - units,
    };
  const perSegment = gsm ? 153 : 67;
  let segments = 1;
  let used = 0;
  for (const size of sizes) {
    if (used + size > perSegment) {
      segments++;
      used = 0;
    }
    used += size;
  }
  return { encoding, units, segments, perSegment, remaining: perSegment - used };
}
