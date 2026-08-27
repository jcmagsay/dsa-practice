import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2056,
  slug: "number-of-valid-move-combinations-on-chessboard",
  title: "Number of Valid Move Combinations On Chessboard",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-valid-move-combinations-on-chessboard/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
