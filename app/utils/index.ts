export const { format: formatNumber } = Intl.NumberFormat("en-GB", {
  notation: "compact",
  maximumFractionDigits: 1,
});
export function randomEntry(arr: Array<unknown>): unknown {
  return arr[Math.floor(Math.random() * arr.length)];
}
