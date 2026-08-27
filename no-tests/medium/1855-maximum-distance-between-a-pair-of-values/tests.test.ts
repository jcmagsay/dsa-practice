import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1855,
  slug: "maximum-distance-between-a-pair-of-values",
  title: "Maximum Distance Between a Pair of Values",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-distance-between-a-pair-of-values/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
