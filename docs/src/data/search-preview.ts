/** Characters a search result usually shows. Search engines measure pixels and change this over
    time, so these stay one editable estimate. */
export const searchPreviewLimits = {
  title: { desktop: 60, mobile: 55 },
  description: { desktop: 158, mobile: 120 },
} as const;

/** Cuts at the last whole word that fits and marks the cut. */
export function cutText(value: string, limit: number): string {
  const text = value.trim().replace(/\s+/g, ' ');
  const characters = Array.from(text);
  if (characters.length <= limit) return text;
  const head = characters.slice(0, limit - 1).join('');
  const space = head.lastIndexOf(' ');
  return `${(space > limit / 2 ? head.slice(0, space) : head).trimEnd()}…`;
}

/** Host and path parts of an address; null when it is not one. */
export function readAddress(value: string | undefined): { host: string; path: string[] } | null {
  if (!value?.trim()) return null;
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(value) ? value : `https://${value.trim()}`);
    // Some engines encode a space in the host instead of refusing it.
    if (!/^https?:$/.test(url.protocol) || /[\s%]/.test(url.host)) return null;
    return { host: url.host, path: url.pathname.split('/').filter(Boolean).map(decode) };
  } catch {
    return null;
  }
}
function decode(part: string) {
  try {
    return decodeURIComponent(part);
  } catch {
    return part;
  }
}
