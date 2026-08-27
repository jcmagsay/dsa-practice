import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2563,
  slug: "count-the-number-of-fair-pairs",
  title: "Count the Number of Fair Pairs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-the-number-of-fair-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
