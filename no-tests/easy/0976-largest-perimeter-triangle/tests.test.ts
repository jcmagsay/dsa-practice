import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 976,
  slug: "largest-perimeter-triangle",
  title: "Largest Perimeter Triangle",
  difficulty: "easy",
  url: "https://leetcode.com/problems/largest-perimeter-triangle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
