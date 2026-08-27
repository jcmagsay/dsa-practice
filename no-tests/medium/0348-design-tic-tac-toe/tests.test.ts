import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 348,
  slug: "design-tic-tac-toe",
  title: "Design Tic-Tac-Toe",
  difficulty: "medium",
  url: "https://leetcode.com/problems/design-tic-tac-toe/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
