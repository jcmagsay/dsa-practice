import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2206,
  slug: "divide-array-into-equal-pairs",
  title: "Divide Array Into Equal Pairs",
  difficulty: "easy",
  url: "https://leetcode.com/problems/divide-array-into-equal-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
