import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3356,
  slug: "zero-array-transformation-ii",
  title: "Zero Array Transformation II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/zero-array-transformation-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
