import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3035,
  slug: "maximum-palindromes-after-operations",
  title: "Maximum Palindromes After Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-palindromes-after-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
