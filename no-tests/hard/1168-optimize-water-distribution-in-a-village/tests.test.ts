import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1168,
  slug: "optimize-water-distribution-in-a-village",
  title: "Optimize Water Distribution in a Village",
  difficulty: "hard",
  url: "https://leetcode.com/problems/optimize-water-distribution-in-a-village/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
