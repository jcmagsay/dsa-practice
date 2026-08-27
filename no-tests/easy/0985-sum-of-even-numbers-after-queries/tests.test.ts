import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 985,
  slug: "sum-of-even-numbers-after-queries",
  title: "Sum of Even Numbers After Queries",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-even-numbers-after-queries/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
