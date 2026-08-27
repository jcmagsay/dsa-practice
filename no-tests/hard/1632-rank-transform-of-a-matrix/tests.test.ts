import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1632,
  slug: "rank-transform-of-a-matrix",
  title: "Rank Transform of a Matrix",
  difficulty: "hard",
  url: "https://leetcode.com/problems/rank-transform-of-a-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
