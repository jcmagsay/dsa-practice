import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1253,
  slug: "reconstruct-a-2-row-binary-matrix",
  title: "Reconstruct a 2-Row Binary Matrix",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reconstruct-a-2-row-binary-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
