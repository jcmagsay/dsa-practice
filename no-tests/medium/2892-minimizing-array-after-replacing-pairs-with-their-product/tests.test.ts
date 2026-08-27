import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2892,
  slug: "minimizing-array-after-replacing-pairs-with-their-product",
  title: "Minimizing Array After Replacing Pairs With Their Product",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimizing-array-after-replacing-pairs-with-their-product/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
