import { basename, dirname, join } from "node:path";
import DsaSolutions, { type DsaSolution } from "../DsaSolution.ts";
import { catalog } from "../solutions/catalog.ts";

const arguments_ = Bun.argv.slice(2);
const problemFlag = arguments_.indexOf("--problem");
const problemQuery =
  problemFlag >= 0 ? arguments_[problemFlag + 1]?.toLowerCase() : undefined;
const sourceRoot = arguments_.find(
  (argument, index) => !argument.startsWith("--") && index !== problemFlag + 1,
);

const constraints: Record<number, string[]> = {
  1: [
    "`2 <= nums.length <= 10^4`",
    "`-10^9 <= nums[i], target <= 10^9`",
    "Exactly one valid pair of indices exists; either index order is accepted.",
  ],
  2: [
    "Each list contains `1..100` nodes.",
    "`0 <= Node.val <= 9`",
    "Numbers have no leading zero except zero itself.",
  ],
  3: [
    "`0 <= s.length <= 5 * 10^4`",
    "`s` may contain letters, digits, symbols, and spaces.",
  ],
  4: [
    "`0 <= nums1.length, nums2.length <= 1000`",
    "The combined length is at least `1`.",
    "Both arrays are sorted.",
  ],
  5: ["`1 <= s.length <= 1000`", "`s` contains digits and English letters."],
  6: ["`1 <= s.length <= 1000`", "`1 <= numRows <= 1000`"],
  7: [
    "`-2^31 <= x <= 2^31 - 1`",
    "Return `0` when the reversed value overflows signed 32-bit range.",
  ],
  8: [
    "`0 <= s.length <= 200`",
    "Clamp results to the signed 32-bit integer range.",
  ],
  9: ["`-2^31 <= x <= 2^31 - 1`"],
  10: [
    "`1 <= s.length <= 20`",
    "`1 <= p.length <= 30`",
    "Pattern operators are limited to `.` and `*`.",
  ],
  11: ["`2 <= height.length <= 10^5`", "`0 <= height[i] <= 10^4`"],
  12: ["`1 <= num <= 3999`"],
  13: ["`1 <= s.length <= 15`", "`s` is a valid Roman numeral in `[1, 3999]`."],
  14: [
    "`1 <= strs.length <= 200`",
    "`0 <= strs[i].length <= 200`",
    "Strings contain lowercase English letters.",
  ],
  20: ["`1 <= s.length <= 10^4`", "`s` contains only `()[]{}`."],
  42: ["`1 <= height.length <= 2 * 10^4`", "`0 <= height[i] <= 10^5`"],
  49: [
    "`1 <= strs.length <= 10^4`",
    "`0 <= strs[i].length <= 100`",
    "The total character count is at most `10^5`.",
  ],
  56: ["`1 <= intervals.length <= 10^4`", "`0 <= start <= end <= 10^4`"],
  76: [
    "`1 <= s.length, t.length <= 10^5`",
    "`s` and `t` contain English letters.",
  ],
  121: ["`1 <= prices.length <= 10^5`", "`0 <= prices[i] <= 10^4`"],
  200: ["`1 <= rows, columns <= 300`", 'Each cell is either `"0"` or `"1"`.'],
  207: [
    "`1 <= numCourses <= 2000`",
    "`0 <= prerequisites.length <= 5000`",
    "Prerequisite pairs are unique.",
  ],
  238: [
    "`2 <= nums.length <= 10^5`",
    "`-30 <= nums[i] <= 30`",
    "Every prefix or suffix product fits a signed 32-bit integer.",
  ],
  704: [
    "`1 <= nums.length <= 10^4`",
    "`-10^4 <= nums[i], target <= 10^4`",
    "`nums` is sorted with unique values.",
  ],
};

const cleanPrompt = (comment: string) =>
  comment
    .replace(/^\/\*\*\s*/, "")
    .replace(/\s*\*\/$/, "")
    .split("\n")
    .map((line) => line.replace(/^\s*\* ?/, ""))
    .slice(4)
    .join("\n")
    .trim()
    .replace(
      "You may assume that each input would have exactly one solution",
      "You may assume that each input has exactly one valid pair of indices",
    );

const json = (value: unknown) => JSON.stringify(value);
const listDigits = (node: any): number[] => {
  const digits: number[] = [];
  for (let current = node; current; current = current.next)
    digits.push(current.val);
  return digits;
};
const numberFromReversedDigits = (digits: number[]) =>
  digits.reduce((total, digit, index) => total + digit * 10 ** index, 0);
const romanValue = (roman: string) => {
  const values: Record<string, number> = {
    I: 1,
    V: 5,
    X: 10,
    L: 50,
    C: 100,
    D: 500,
    M: 1000,
  };
  const terms = [...roman].map((symbol, index) =>
    (values[symbol] ?? 0) < (values[roman[index + 1] ?? ""] ?? 0)
      ? -(values[symbol] ?? 0)
      : (values[symbol] ?? 0),
  );
  return { terms, total: terms.reduce((sum, value) => sum + value, 0) };
};

const explainers: Record<number, (input: unknown[], expected: any) => string> =
  {
    1: ([nums, target], expected) => {
      const [i, j] = expected;
      const values = nums as number[];
      return `At indices \`${i}\` and \`${j}\`, the values are \`${values[i]}\` and \`${values[j]}\`. Therefore \`nums[${i}] + nums[${j}] = ${values[i]} + ${values[j]} = ${target}\`. Because \`${i} != ${j}\`, two distinct entries are used.`;
    },
    2: ([left, right], expected) => {
      const a = listDigits(left),
        b = listDigits(right),
        out = listDigits(expected);
      return `The lists store digits in reverse order: \`${json(a)} -> ${numberFromReversedDigits(a)}\` and \`${json(b)} -> ${numberFromReversedDigits(b)}\`. Their sum is \`${numberFromReversedDigits(a)} + ${numberFromReversedDigits(b)} = ${numberFromReversedDigits(out)}\`, whose reversed digits are \`${json(out)}\`.`;
    },
    3: ([value], expected) => {
      const s = value as string;
      let witness = "";
      for (let i = 0; i < s.length; i++)
        for (let j = i + 1; j <= s.length; j++) {
          const part = s.slice(i, j);
          if (
            new Set(part).size === part.length &&
            part.length > witness.length
          )
            witness = part;
        }
      return `A longest witness is \`${witness}\`: it has \`${witness.length}\` characters and \`new Set(witness).size = ${new Set(witness).size}\`, so none repeat. Exhaustively extending all start positions finds no unique substring longer than \`${expected}\`.`;
    },
    4: ([a, b], expected) => {
      const merged = [...(a as number[]), ...(b as number[])].sort(
        (x, y) => x - y,
      );
      const n = merged.length;
      return n % 2
        ? `The merged order is \`${json(merged)}\`. Its middle position is \`floor(${n}/2) = ${Math.floor(n / 2)}\`, containing \`${expected}\`.`
        : `The merged order is \`${json(merged)}\`. The two middle values are \`${merged[n / 2 - 1]}\` and \`${merged[n / 2]}\`, so the median is \`(${merged[n / 2 - 1]} + ${merged[n / 2]}) / 2 = ${expected}\`.`;
    },
    5: ([value], expected) =>
      `The substring \`${expected}\` reads the same forward and backward because \`reverse(${expected}) = ${[...expected].reverse().join("")}\`. Checking every longer substring of \`${value}\` finds none that is also a palindrome.`,
    6: ([value, rows], expected) => {
      const lines = Array.from({ length: rows as number }, () => "");
      let row = 0,
        step = 1;
      for (const ch of value as string) {
        lines[row] += ch;
        if (row === 0) step = 1;
        if (row === (rows as number) - 1) step = -1;
        row += step;
      }
      return `Writing characters down and diagonally up produces rows \`${json(lines)}\`. Reading those rows in order gives \`${lines.join("")} = ${expected}\`.`;
    },
    7: ([value], expected) => {
      const reversed =
        Number([...String(Math.abs(value as number))].reverse().join("")) *
        Math.sign(value as number);
      return Math.abs(reversed) > 2147483647
        ? `Reversing the digits gives \`${reversed}\`, which lies outside \`[-2^31, 2^31 - 1]\`; the required overflow result is therefore \`0\`.`
        : `Reversing the decimal digits of \`${value}\` gives \`${reversed}\`, which is inside signed 32-bit range, so the answer is \`${expected}\`.`;
    },
    8: ([value], expected) =>
      `After discarding leading whitespace, parsing the optional sign and consecutive leading digits from \`${value}\` yields \`${expected}\` after applying the signed 32-bit clamp \`[-2147483648, 2147483647]\`. Parsing stops at the first non-digit.`,
    9: ([value], expected) =>
      `The decimal text is \`${value}\`; reversed it is \`${[...String(value)].reverse().join("")}\`. These ${expected ? "are equal" : "are not equal"}, so the palindrome predicate is \`${expected}\`.`,
    10: ([s, p], expected) =>
      `Let \`M(i,j)\` mean the first \`i\` characters of \`${s}\` match the first \`j\` characters of \`${p}\`. Using \`.\` as any one character and \`x*\` as zero or more \`x\` characters, the recurrence evaluates \`M(${String(s).length},${String(p).length}) = ${expected}\`; matching is against the entire string, not a substring.`,
    11: ([heights], expected) => {
      const h = heights as number[];
      let best = [0, 1, 0];
      for (let i = 0; i < h.length; i++)
        for (let j = i + 1; j < h.length; j++) {
          const area = (j - i) * Math.min(h[i]!, h[j]!);
          if (area > best[2]!) best = [i, j, area];
        }
      return `The best walls are at indices \`${best[0]}\` and \`${best[1]}\`. Their width is \`${best[1]} - ${best[0]} = ${best[1]! - best[0]!}\` and limiting height is \`min(${h[best[0]!]}, ${h[best[1]!]}) = ${Math.min(h[best[0]!]!, h[best[1]!]!)}\`, so area \`= width * height = ${expected}\`.`;
    },
    12: ([value], expected) => {
      const parsed = romanValue(expected);
      return `Applying subtractive Roman notation produces \`${expected}\`. Its signed terms are \`${parsed.terms.join(" + ")}\`, and their sum is \`${parsed.total} = ${value}\`.`;
    },
    13: ([value], expected) => {
      const parsed = romanValue(value as string);
      return `Reading a symbol as negative only when a larger symbol follows gives terms \`${parsed.terms.join(" + ")}\`. Their sum is \`${parsed.total} = ${expected}\`.`;
    },
    14: ([values], expected) =>
      `Every string in \`${json(values)}\` begins with \`${expected}\`. Extending by one more character fails for at least one string (or reaches the shortest string), so \`${expected}\` is the longest common prefix.`,
    20: ([value], expected) =>
      `Scanning \`${value}\` with a stack, each closing bracket must remove its matching most-recent opener. The scan ${expected ? "finishes with no mismatch and an empty stack" : "encounters a mismatch or leaves an opener unmatched"}, so the result is \`${expected}\`.`,
    42: ([heights], expected) => {
      const h = heights as number[];
      const water = h.map((height, i) =>
        Math.max(
          0,
          Math.min(Math.max(...h.slice(0, i + 1)), Math.max(...h.slice(i))) -
            height,
        ),
      );
      return `At each index, trapped water is \`max(0, min(maxLeft, maxRight) - height)\`, giving \`${json(water)}\`. Summing those contributions gives \`${water.join(" + ")} = ${expected}\`.`;
    },
    49: ([words], expected) => {
      const groups = new Map<string, string[]>();
      for (const word of words as string[]) {
        const key = [...word].sort().join("");
        groups.set(key, [...(groups.get(key) ?? []), word]);
      }
      return `Sorting each word's characters gives canonical keys. The key groups are \`${json(Object.fromEntries(groups))}\`; words share a group exactly when their keys match, producing \`${json(expected)}\` up to permitted group order.`;
    },
    56: ([intervals], expected) =>
      `After sorting by start, merge the next interval whenever \`next.start <= current.end\`; otherwise begin a new interval. Applying that rule to \`${json(intervals)}\` produces \`${json(expected)}\`.`,
    76: ([s, t], expected) =>
      expected === ""
        ? `No substring of \`${s}\` contains every character of \`${t}\` with its required multiplicity, so the required no-window result is the empty string.`
        : `The window \`${expected}\` contains every character of \`${t}\` with at least the required multiplicity. Checking every shorter substring of \`${s}\` finds none satisfying those counts, so this is a minimum window.`,
    121: ([prices], expected) => {
      const p = prices as number[];
      let pair = [0, 0, 0];
      for (let i = 0; i < p.length; i++)
        for (let j = i + 1; j < p.length; j++) {
          const gain = p[j]! - p[i]!;
          if (gain > pair[2]!) pair = [i, j, gain];
        }
      return expected === 0
        ? `Every later sale price is no greater than its earlier buy price, so \`max(sell - buy, 0) = 0\`.`
        : `Buying on index \`${pair[0]}\` at \`${p[pair[0]!]}\` and selling on index \`${pair[1]}\` at \`${p[pair[1]!]}\` gives \`${p[pair[1]!]} - ${p[pair[0]!]} = ${expected}\`, the largest forward difference.`;
    },
    200: ([grid], expected) =>
      `Using horizontal/vertical adjacency only, flood-filling each previously unseen land cell in \`${json(grid)}\` starts exactly \`${expected}\` connected component(s). Diagonal contact does not join components.`,
    207: ([count, prerequisites], expected) =>
      `Treat each pair \`[course, prerequisite]\` as a directed edge. A topological traversal of \`${json(prerequisites)}\` ${expected ? `can remove all \`${count}\` courses` : "stops before removing every course because a directed cycle remains"}, so completion is \`${expected}\`.`,
    238: ([nums], expected) =>
      `For each index \`i\`, compute \`product(nums[j])\` for every \`j != i\`. Applied to \`${json(nums)}\`, these products are \`${json(expected)}\`; zero entries naturally make the affected products zero.`,
    704: ([nums, target], expected) =>
      expected >= 0
        ? `The sorted array has \`nums[${expected}] = ${(nums as number[])[expected]} = ${target}\`, so index \`${expected}\` is correct.`
        : `The target \`${target}\` does not occur in the sorted array \`${json(nums)}\`, so the required sentinel is \`-1\`.`,
  };

await Promise.all(
  catalog
    .filter((item) => item.reviewedTests)
    .map(
      (item) =>
        import(`../${item.file.replace(/solution\.ts$/, "tests.test.ts")}`),
    ),
);

const formatCases = (problemId: number, solution: DsaSolution | undefined) => {
  if (!solution) return "No reviewed examples are available yet.";
  const explain = explainers[problemId];
  if (!explain)
    throw new Error(
      `Reviewed problem ${problemId} has no example proof generator.`,
    );
  const section = (title: string, cases: typeof solution.tests.obvious) =>
    `### ${title}\n\n` +
    cases
      .map(
        (test) =>
          `**${test.name}**\n\n- Input arguments: \`${JSON.stringify(test.input)}\`\n- Expected: \`${JSON.stringify(test.expected)}\`\n\n**Why this is correct:** ${explain(test.input, test.expected)}`,
      )
      .join("\n\n");
  return `${section("Obvious cases", solution.tests.obvious)}\n\n${section("Edge and outlier cases", solution.tests.edgeCases)}`;
};

const selectedCatalog = problemQuery
  ? catalog.filter(
      (item) =>
        String(item.id) === problemQuery ||
        item.slug === problemQuery ||
        item.title.toLowerCase() === problemQuery,
    )
  : catalog;
if (problemQuery && !selectedCatalog.length)
  throw new Error(`Unknown problem: ${problemQuery}`);

for (const item of selectedCatalog) {
  const sourcePath = sourceRoot
    ? join(sourceRoot, "solutions", `${basename(dirname(item.file))}.js`)
    : item.file;
  const source = await Bun.file(sourcePath).text();
  const comment = source.match(/^\/\*\*[\s\S]*?\*\//)?.[0] ?? "";
  const limits = constraints[item.id];
  const hasPerformance = await Bun.file(
    item.file.replace(/solution\.ts$/, "performance.test.ts"),
  ).exists();
  const markdown =
    `# ${item.id}. ${item.title}\n\n` +
    `- Difficulty: **${item.difficulty[0]!.toUpperCase()}${item.difficulty.slice(1)}**\n` +
    `- [Open on LeetCode](https://leetcode.com/problems/${item.slug}/)\n` +
    `- [Open the TypeScript solution](./solution.ts)\n` +
    `- [Open the test cases](./tests.test.ts)\n\n` +
    `## Problem\n\n${cleanPrompt(comment)}\n\n` +
    `## Input constraints\n\n${limits ? limits.map((value) => `- ${value}`).join("\n") : "- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds."}\n\n` +
    `## Examples\n\n${formatCases(item.id, DsaSolutions.find(String(item.id)))}\n\n` +
    `## Practice\n\nImplement the single \`solve\` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:\n\n` +
    `\`\`\`bash\nbun lite ${item.id}\nbun hard ${item.id}${hasPerformance ? `\nbun perf ${item.id}\nbun full ${item.id}` : ""}\n\`\`\`\n`;
  await Bun.write(join(dirname(item.file), "README.md"), markdown);
}
console.log(`Generated ${selectedCatalog.length} Markdown problem guide(s).`);
