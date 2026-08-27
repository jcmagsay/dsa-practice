import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2521,
  slug: "distinct-prime-factors-of-product-of-array",
  title: "Distinct Prime Factors of Product of Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/distinct-prime-factors-of-product-of-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
