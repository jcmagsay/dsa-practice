import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2898,
  slug: "maximum-linear-stock-score",
  title: "Maximum Linear Stock Score",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-linear-stock-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
