import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3423,
  slug: "maximum-difference-between-adjacent-elements-in-a-circular-array",
  title: "Maximum Difference Between Adjacent Elements in a Circular Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-difference-between-adjacent-elements-in-a-circular-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
