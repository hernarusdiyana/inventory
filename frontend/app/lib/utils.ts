// (utility for merging classes)
export function cn(...classes: (string | undefined)[]) {
  return classes.filter(Boolean).join(" ");
}
