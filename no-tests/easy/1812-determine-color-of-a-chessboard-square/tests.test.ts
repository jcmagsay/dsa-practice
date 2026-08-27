import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1812,
  slug: "determine-color-of-a-chessboard-square",
  title: "Determine Color of a Chessboard Square",
  difficulty: "easy",
  url: "https://leetcode.com/problems/determine-color-of-a-chessboard-square/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
