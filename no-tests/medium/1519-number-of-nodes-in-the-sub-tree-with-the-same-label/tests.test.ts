import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1519,
  slug: "number-of-nodes-in-the-sub-tree-with-the-same-label",
  title: "Number of Nodes in the Sub-Tree With the Same Label",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-nodes-in-the-sub-tree-with-the-same-label/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
