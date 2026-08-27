import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2744,
  slug: "find-maximum-number-of-string-pairs",
  title: "Find Maximum Number of String Pairs",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-maximum-number-of-string-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
