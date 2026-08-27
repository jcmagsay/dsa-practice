import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2635,
  slug: "apply-transform-over-each-element-in-array",
  title: "Apply Transform Over Each Element in Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/apply-transform-over-each-element-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
