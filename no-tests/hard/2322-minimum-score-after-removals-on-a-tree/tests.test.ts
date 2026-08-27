import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2322,
  slug: "minimum-score-after-removals-on-a-tree",
  title: "Minimum Score After Removals on a Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-score-after-removals-on-a-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
