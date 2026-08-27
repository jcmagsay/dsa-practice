import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2419,
  slug: "longest-subarray-with-maximum-bitwise-and",
  title: "Longest Subarray With Maximum Bitwise AND",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-subarray-with-maximum-bitwise-and/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
