import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2507,
  slug: "smallest-value-after-replacing-with-sum-of-prime-factors",
  title: "Smallest Value After Replacing With Sum of Prime Factors",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-value-after-replacing-with-sum-of-prime-factors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
