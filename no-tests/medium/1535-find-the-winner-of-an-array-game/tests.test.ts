import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1535,
  slug: "find-the-winner-of-an-array-game",
  title: "Find the Winner of an Array Game",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-winner-of-an-array-game/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
