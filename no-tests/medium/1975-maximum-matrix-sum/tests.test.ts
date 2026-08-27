import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1975,
  slug: "maximum-matrix-sum",
  title: "Maximum Matrix Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-matrix-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
