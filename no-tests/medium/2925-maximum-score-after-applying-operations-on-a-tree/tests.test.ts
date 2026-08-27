import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2925,
  slug: "maximum-score-after-applying-operations-on-a-tree",
  title: "Maximum Score After Applying Operations on a Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-score-after-applying-operations-on-a-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
