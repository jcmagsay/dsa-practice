import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1275,
  slug: "find-winner-on-a-tic-tac-toe-game",
  title: "Find Winner on a Tic Tac Toe Game",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-winner-on-a-tic-tac-toe-game/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
