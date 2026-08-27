import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2481,
  slug: "minimum-cuts-to-divide-a-circle",
  title: "Minimum Cuts to Divide a Circle",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-cuts-to-divide-a-circle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
