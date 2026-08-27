import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1237,
  slug: "find-positive-integer-solution-for-a-given-equation",
  title: "Find Positive Integer Solution for a Given Equation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-positive-integer-solution-for-a-given-equation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
