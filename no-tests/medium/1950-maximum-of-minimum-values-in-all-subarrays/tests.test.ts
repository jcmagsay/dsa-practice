import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1950,
  slug: "maximum-of-minimum-values-in-all-subarrays",
  title: "Maximum of Minimum Values in All Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-of-minimum-values-in-all-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
