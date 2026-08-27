import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 329,
  slug: "longest-increasing-path-in-a-matrix",
  title: "Longest Increasing Path in a Matrix",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-increasing-path-in-a-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
