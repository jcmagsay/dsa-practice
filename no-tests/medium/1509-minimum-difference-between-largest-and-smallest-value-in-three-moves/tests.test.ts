import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1509,
  slug: "minimum-difference-between-largest-and-smallest-value-in-three-moves",
  title: "Minimum Difference Between Largest and Smallest Value in Three Moves",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-difference-between-largest-and-smallest-value-in-three-moves/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
