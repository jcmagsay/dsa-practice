import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 782,
  slug: "transform-to-chessboard",
  title: "Transform to Chessboard",
  difficulty: "hard",
  url: "https://leetcode.com/problems/transform-to-chessboard/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
