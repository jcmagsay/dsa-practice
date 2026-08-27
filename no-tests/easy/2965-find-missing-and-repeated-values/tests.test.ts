import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2965,
  slug: "find-missing-and-repeated-values",
  title: "Find Missing and Repeated Values",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-missing-and-repeated-values/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
