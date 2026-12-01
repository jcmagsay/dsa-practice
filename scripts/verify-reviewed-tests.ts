import { isDeepStrictEqual } from "node:util";
import vm from "node:vm";
import DsaSolutions, { expectedValues, type DsaSolution } from "../DsaSolution.ts";
import { catalog } from "../solutions/catalog.ts";
import { ListNode } from "../structures/List.ts";
import { localProblemIds } from "./local-problems.ts";

const sourceRoot = Bun.argv[2];
if (!sourceRoot)
  throw new Error(
    "Usage: bun run verify:reviewed /path/to/leetcode-javascript",
  );

const functionNames: Record<number, string> = {
  1: "twoSum",
  2: "addTwoNumbers",
  3: "lengthOfLongestSubstring",
  4: "findMedianSortedArrays",
  5: "longestPalindrome",
  6: "convert",
  7: "reverse",
  8: "myAtoi",
  9: "isPalindrome",
  10: "isMatch",
  11: "maxArea",
  12: "intToRoman",
  13: "romanToInt",
  14: "longestCommonPrefix",
  15: "threeSum",
  17: "letterCombinations",
  19: "removeNthFromEnd",
  20: "isValid",
  21: "mergeTwoLists",
  22: "generateParenthesis",
  23: "mergeKLists",
  25: "reverseKGroup",
  33: "search",
  36: "isValidSudoku",
  37: "solveSudoku",
  39: "combinationSum",
  40: "combinationSum2",
  42: "trap",
  49: "groupAnagrams",
  56: "merge",
  76: "minWindow",
  121: "maxProfit",
  200: "numIslands",
  207: "canFinish",
  238: "productExceptSelf",
  704: "search",
};

const reviewed = catalog.filter(
  (item) => item.reviewedTests && !localProblemIds.has(item.id),
);
await Promise.all(
  reviewed.map(
    (item) =>
      import(`../${item.file.replace(/solution\.ts$/, "tests.test.ts")}`),
  ),
);

let assertions = 0;
let failures = 0;
for (const item of reviewed) {
  const solution = DsaSolutions.find(String(item.id)) as DsaSolution;
  const functionName = functionNames[item.id];
  if (!functionName) {
    console.error(`Missing reference function mapping for ${item.id}`);
    failures++;
    continue;
  }

  const upstreamPath = `${sourceRoot}/solutions/${String(item.id).padStart(4, "0")}-${item.slug}.js`;
  const source = await Bun.file(upstreamPath).text();
  const context: Record<string, unknown> = { ListNode };
  vm.createContext(context);
  vm.runInContext(`${source}\nthis.__reference = ${functionName};`, context, {
    filename: upstreamPath,
  });
  const reference = context.__reference as (...args: unknown[]) => unknown;
  const normalize = solution.normalize ?? ((value: unknown) => value);

  for (const testCase of [
    ...solution.tests.obvious,
    ...solution.tests.edgeCases,
  ]) {
    assertions++;
    try {
      const input = structuredClone(testCase.input);
      const result = reference(...input);
      const actual = testCase.expectedInput ? input : result;
      const expected = expectedValues(testCase);
      const normalizedActual = normalize(actual);
      if (
        !expected.some((value) =>
          isDeepStrictEqual(normalizedActual, normalize(value)),
        )
      ) {
        failures++;
        console.error(
          `${item.id} ${testCase.name}: expected ${JSON.stringify(expected)}, upstream returned ${JSON.stringify(actual)}`,
        );
      }
    } catch (error) {
      failures++;
      console.error(`${item.id} ${testCase.name}: upstream threw`, error);
    }
  }
}

console.log(
  `Verified ${assertions} assertions across ${reviewed.length} reviewed problems: ${failures} failure(s).`,
);
if (failures) process.exitCode = 1;
