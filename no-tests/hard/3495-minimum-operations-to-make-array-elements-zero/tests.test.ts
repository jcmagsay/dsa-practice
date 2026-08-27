import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3495,
  slug: "minimum-operations-to-make-array-elements-zero",
  title: "Minimum Operations to Make Array Elements Zero",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-operations-to-make-array-elements-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
