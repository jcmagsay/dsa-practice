import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1130,
  slug: "minimum-cost-tree-from-leaf-values",
  title: "Minimum Cost Tree From Leaf Values",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-cost-tree-from-leaf-values/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
