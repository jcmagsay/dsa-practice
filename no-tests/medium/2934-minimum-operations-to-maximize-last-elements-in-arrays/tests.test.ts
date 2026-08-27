import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2934,
  slug: "minimum-operations-to-maximize-last-elements-in-arrays",
  title: "Minimum Operations to Maximize Last Elements in Arrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-maximize-last-elements-in-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
