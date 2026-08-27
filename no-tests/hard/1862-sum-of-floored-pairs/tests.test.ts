import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1862,
  slug: "sum-of-floored-pairs",
  title: "Sum of Floored Pairs",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-floored-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
