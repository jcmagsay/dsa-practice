import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2460,
  slug: "apply-operations-to-an-array",
  title: "Apply Operations to an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/apply-operations-to-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
