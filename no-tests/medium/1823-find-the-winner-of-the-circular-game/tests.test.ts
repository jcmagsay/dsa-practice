import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1823,
  slug: "find-the-winner-of-the-circular-game",
  title: "Find the Winner of the Circular Game",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-winner-of-the-circular-game/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
