/** Tells a scanner, which types like a very fast keyboard, from a person. */
export const scanKeyGap = 35;
export const scanMinLength = 4;

export type ScanBuffer = {
  /** Feed every keydown. Returns the code when Enter ends a fast burst, otherwise null. */
  feed: (key: string, time: number) => string | null;
  /** Whether the next printable key starts a new burst. */
  starting: (time: number) => boolean;
  reset: () => void;
};

export function createScanBuffer(gap = scanKeyGap, minLength = scanMinLength): ScanBuffer {
  let text = '';
  let last = Number.NEGATIVE_INFINITY;
  const reset = () => {
    text = '';
    last = Number.NEGATIVE_INFINITY;
  };
  const starting = (time: number) => !text || time - last > gap;
  return {
    reset,
    starting,
    feed(key, time) {
      if (key === 'Enter') {
        const code = !starting(time) && text.length >= minLength ? text : null;
        reset();
        return code;
      }
      // Shift and the other modifier keys arrive between the characters of a scanner.
      if (Array.from(key).length !== 1) return null;
      if (starting(time)) text = '';
      text += key;
      last = time;
      return null;
    },
  };
}
