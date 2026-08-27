import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3520,
  slug: "minimum-threshold-for-inversion-pairs-count",
  title: "Minimum Threshold for Inversion Pairs Count",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-threshold-for-inversion-pairs-count/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
