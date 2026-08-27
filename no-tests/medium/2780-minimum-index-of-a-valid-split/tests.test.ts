import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2780,
  slug: "minimum-index-of-a-valid-split",
  title: "Minimum Index of a Valid Split",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-index-of-a-valid-split/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
