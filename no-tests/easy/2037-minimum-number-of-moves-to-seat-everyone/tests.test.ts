import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2037,
  slug: "minimum-number-of-moves-to-seat-everyone",
  title: "Minimum Number of Moves to Seat Everyone",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-number-of-moves-to-seat-everyone/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
