import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 794,
  slug: "valid-tic-tac-toe-state",
  title: "Valid Tic-Tac-Toe State",
  difficulty: "medium",
  url: "https://leetcode.com/problems/valid-tic-tac-toe-state/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
