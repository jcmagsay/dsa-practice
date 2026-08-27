import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1814,
  slug: "count-nice-pairs-in-an-array",
  title: "Count Nice Pairs in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-nice-pairs-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
