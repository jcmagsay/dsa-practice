import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 963,
  slug: "minimum-area-rectangle-ii",
  title: "Minimum Area Rectangle II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-area-rectangle-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
