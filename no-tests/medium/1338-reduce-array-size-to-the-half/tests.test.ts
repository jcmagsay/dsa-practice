import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1338,
  slug: "reduce-array-size-to-the-half",
  title: "Reduce Array Size to The Half",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reduce-array-size-to-the-half/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
