import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1792,
  slug: "maximum-average-pass-ratio",
  title: "Maximum Average Pass Ratio",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-average-pass-ratio/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
