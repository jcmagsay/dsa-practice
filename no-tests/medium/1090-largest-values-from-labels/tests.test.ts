import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1090,
  slug: "largest-values-from-labels",
  title: "Largest Values From Labels",
  difficulty: "medium",
  url: "https://leetcode.com/problems/largest-values-from-labels/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
