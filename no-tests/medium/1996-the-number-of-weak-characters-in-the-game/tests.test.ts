import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1996,
  slug: "the-number-of-weak-characters-in-the-game",
  title: "The Number of Weak Characters in the Game",
  difficulty: "medium",
  url: "https://leetcode.com/problems/the-number-of-weak-characters-in-the-game/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
