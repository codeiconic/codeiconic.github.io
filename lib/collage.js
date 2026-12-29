// Splits n photos into blocks of 3-5, each of which fills a 4x2 grid with no gaps (1 or 2 photos make their own row).
export function blocks(list) {
  const out = [];
  for (let i = 0; i < list.length;) {
    const left = list.length - i, n = left <= 5 ? left : left === 6 || left === 7 ? left - 3 : 4;
    out.push(list.slice(i, i += n));
  }
  return out;
}
