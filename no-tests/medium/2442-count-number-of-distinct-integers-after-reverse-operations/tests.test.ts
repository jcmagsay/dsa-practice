import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2442,
  slug: "count-number-of-distinct-integers-after-reverse-operations",
  title: "Count Number of Distinct Integers After Reverse Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
