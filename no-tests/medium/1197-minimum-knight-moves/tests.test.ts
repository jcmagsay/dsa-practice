import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1197,
  slug: "minimum-knight-moves",
  title: "Minimum Knight Moves",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-knight-moves/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
