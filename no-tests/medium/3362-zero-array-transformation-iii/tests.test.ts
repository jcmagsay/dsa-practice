import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3362,
  slug: "zero-array-transformation-iii",
  title: "Zero Array Transformation III",
  difficulty: "medium",
  url: "https://leetcode.com/problems/zero-array-transformation-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
