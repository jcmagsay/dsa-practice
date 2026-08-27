import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3397,
  slug: "maximum-number-of-distinct-elements-after-operations",
  title: "Maximum Number of Distinct Elements After Operations",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-distinct-elements-after-operations/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
