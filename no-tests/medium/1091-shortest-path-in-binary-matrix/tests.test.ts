import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1091,
  slug: "shortest-path-in-binary-matrix",
  title: "Shortest Path in Binary Matrix",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
