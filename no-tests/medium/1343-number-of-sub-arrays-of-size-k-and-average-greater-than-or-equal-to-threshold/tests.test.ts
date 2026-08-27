import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1343,
  slug: "number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold",
  title:
    "Number of Sub-arrays of Size K and Average Greater than or Equal to Threshold",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-sub-arrays-of-size-k-and-average-greater-than-or-equal-to-threshold/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
