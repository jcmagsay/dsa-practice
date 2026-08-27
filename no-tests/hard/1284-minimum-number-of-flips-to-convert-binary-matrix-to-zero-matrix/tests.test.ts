import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1284,
  slug: "minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix",
  title: "Minimum Number of Flips to Convert Binary Matrix to Zero Matrix",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-flips-to-convert-binary-matrix-to-zero-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
