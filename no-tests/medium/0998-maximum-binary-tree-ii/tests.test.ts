import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 998,
  slug: "maximum-binary-tree-ii",
  title: "Maximum Binary Tree II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-binary-tree-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
