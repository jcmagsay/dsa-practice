import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2626,
  slug: "array-reduce-transformation",
  title: "Array Reduce Transformation",
  difficulty: "easy",
  url: "https://leetcode.com/problems/array-reduce-transformation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
