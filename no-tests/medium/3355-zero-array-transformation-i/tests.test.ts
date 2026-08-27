import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3355,
  slug: "zero-array-transformation-i",
  title: "Zero Array Transformation I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/zero-array-transformation-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
