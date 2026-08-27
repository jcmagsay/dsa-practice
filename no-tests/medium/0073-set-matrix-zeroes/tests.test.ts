import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 73,
  slug: "set-matrix-zeroes",
  title: "Set Matrix Zeroes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/set-matrix-zeroes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
