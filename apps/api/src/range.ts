/** Reads "bytes=0-99", "bytes=100-" and "bytes=-100". Others are ignored. */
export const parseRange = (header: string | null, size: number) => {
  const match = header?.match(/^bytes=(\d*)-(\d*)$/);
  if (!match || (!match[1] && !match[2])) return null;
  const [, first, last] = match;
  const offset = first ? Number(first) : Math.max(size - Number(last), 0);
  const end = first && last ? Math.min(Number(last), size - 1) : size - 1;
  if (offset > end) return 'invalid';
  return { offset, length: end - offset + 1 };
};
