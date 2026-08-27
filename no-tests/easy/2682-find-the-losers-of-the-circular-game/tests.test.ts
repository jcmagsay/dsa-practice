import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2682,
  slug: "find-the-losers-of-the-circular-game",
  title: "Find the Losers of the Circular Game",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-losers-of-the-circular-game/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
