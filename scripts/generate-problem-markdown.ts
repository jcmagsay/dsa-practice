import { basename, dirname, join } from "node:path";
import DsaSolutions, { expectedValues, type DsaSolution } from "../DsaSolution.ts";
import { catalog } from "../solutions/catalog.ts";
import { localProblemIds } from "./local-problems.ts";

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
  2951: ["`3 <= mountain.length <= 100`", "`1 <= mountain[i] <= 100`"],
  9001: [
    "All meetings occur on the same day.",
    "`start` and `end` are integer minutes after midnight, with `start < end`.",
    "The calendar can be empty or unsorted.",
  ],
  9002: [
    "The input is an array of integers.",
    "The target is always `2022`.",
    "The two entries must have distinct indices, even when their values are equal.",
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

const formatCoverage = (solution: DsaSolution | undefined) => {
  if (!solution?.tests.obvious.length)
    return "Test cases have not been reviewed yet.";
  const section = (title: string, cases: typeof solution.tests.obvious) =>
    `### ${title}\n\n` +
    cases
      .map(
        (test) =>
          `- **${test.name}**\n  - Input: \`${JSON.stringify(test.input)}\`\n  - Expected: ${expectedValues(test).map((value) => `\`${JSON.stringify(value)}\``).join(" or ")}`,
      )
      .join("\n");
  return `${section("Lite · core behavior", solution.tests.obvious)}\n\n${section("Hard · edge and outlier behavior", solution.tests.edgeCases)}`;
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

await Promise.all(
  selectedCatalog
    .filter((item) => item.reviewedTests || problemQuery)
    .map((item) => import(`../${item.file.replace(/solution\.ts$/, "tests.test.ts")}`)),
);

for (const item of selectedCatalog) {
  const isLocal = localProblemIds.has(item.id);
  const sourcePath = sourceRoot && !isLocal
    ? join(sourceRoot, "solutions", `${basename(dirname(item.file))}.js`)
    : item.file;
  const source = await Bun.file(sourcePath).text();
  const comment = source.match(/^\/\*\*[\s\S]*?\*\//)?.[0] ?? "";
  const limits = constraints[item.id];
  const hasPerformance = await Bun.file(
    item.file.replace(/solution\.ts$/, "performance.test.ts"),
  ).exists();
  const performance = hasPerformance
    ? ((
        await import(
          `../${item.file.replace(/solution\.ts$/, "performance.test.ts")}`
        )
      ).default as {
        expectedTime: string;
        cases: { name: string; size: string }[];
      })
    : undefined;
  const performanceCoverage = performance
    ? `\n\n### Performance · ${performance.expectedTime}\n\n${performance.cases.map((test) => `- ${test.name} (${test.size})`).join("\n")}`
    : "";
  const markdown =
    `# ${item.id}. ${item.title}\n\n` +
    `- Difficulty: **${item.difficulty[0]!.toUpperCase()}${item.difficulty.slice(1)}**\n` +
    (isLocal ? "" : `- [Open on LeetCode](https://leetcode.com/problems/${item.slug}/)\n`) +
    `- [Open the TypeScript solution](./solution.ts)\n` +
    `- [Open the test cases](./tests.test.ts)\n\n` +
    `## Problem\n\n${cleanPrompt(comment)}\n\n` +
    `## Input constraints\n\n${limits ? limits.map((value) => `- ${value}`).join("\n") : "- ⚠️ Constraints have not been independently verified yet. Check the linked problem before relying on input bounds."}\n\n` +
    `## Examples and test coverage\n\n${formatCoverage(DsaSolutions.find(String(item.id)))}${performanceCoverage}\n\n` +
    `## Practice\n\nImplement the single \`solve\` function in the adjacent TypeScript file. Start with the readable cases, then increase confidence:\n\n` +
    `\`\`\`bash\nbun lite ${item.id}\nbun hard ${item.id}${hasPerformance ? `\nbun perf ${item.id}\nbun full ${item.id}` : ""}\n\`\`\`\n`;
  await Bun.write(join(dirname(item.file), "README.md"), markdown);
}
console.log(`Generated ${selectedCatalog.length} Markdown problem guide(s).`);
