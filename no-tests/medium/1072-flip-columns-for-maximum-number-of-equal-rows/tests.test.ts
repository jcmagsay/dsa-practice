import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1072,
  slug: "flip-columns-for-maximum-number-of-equal-rows",
  title: "Flip Columns For Maximum Number of Equal Rows",
  difficulty: "medium",
  url: "https://leetcode.com/problems/flip-columns-for-maximum-number-of-equal-rows/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
