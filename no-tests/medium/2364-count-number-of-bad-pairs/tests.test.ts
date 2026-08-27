import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2364,
  slug: "count-number-of-bad-pairs",
  title: "Count Number of Bad Pairs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-number-of-bad-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
