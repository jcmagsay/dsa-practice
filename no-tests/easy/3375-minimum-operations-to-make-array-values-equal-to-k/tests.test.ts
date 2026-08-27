import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3375,
  slug: "minimum-operations-to-make-array-values-equal-to-k",
  title: "Minimum Operations to Make Array Values Equal to K",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-operations-to-make-array-values-equal-to-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
