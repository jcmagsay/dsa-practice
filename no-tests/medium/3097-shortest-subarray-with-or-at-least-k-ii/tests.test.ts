import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3097,
  slug: "shortest-subarray-with-or-at-least-k-ii",
  title: "Shortest Subarray With OR at Least K II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
