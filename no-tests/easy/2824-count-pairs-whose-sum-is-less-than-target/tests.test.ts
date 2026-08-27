import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2824,
  slug: "count-pairs-whose-sum-is-less-than-target",
  title: "Count Pairs Whose Sum is Less than Target",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-pairs-whose-sum-is-less-than-target/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
