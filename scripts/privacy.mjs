// Generic personal-data patterns that must never reach the published site.
const rules = [
  {
    id: "pe-mobile",
    pattern: /(?:\+?51[\s-]?)?(?<![\w.,#])9\d{2}[\s-]?\d{3}[\s-]?\d{3}(?![\w.,])/g,
  },
  { id: "country-code", pattern: /\+51(?!\d)|\+51\s/g },
  { id: "eight-digit-id", pattern: /(?<![\w.,\-/#])\d{8}(?![\w.,\-/])/g },
  { id: "template-leak", pattern: /its\.ashwin\.23@gmail\.com|8248669086|Ashhhhhhh/gi },
];

export function findLeaks(text) {
  const found = new Map();
  for (const { id, pattern } of rules) {
    for (const match of text.matchAll(pattern)) {
      const at = match.index ?? 0;
      const overlaps = [...found.values()].some((f) => at >= f.at && at < f.at + f.match.length);
      if (!overlaps) found.set(`${id}:${at}`, { rule: id, match: match[0], at });
    }
  }
  return [...found.values()];
}
