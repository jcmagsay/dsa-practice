import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1885,
  slug: "count-pairs-in-two-arrays",
  title: "Count Pairs in Two Arrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-pairs-in-two-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
