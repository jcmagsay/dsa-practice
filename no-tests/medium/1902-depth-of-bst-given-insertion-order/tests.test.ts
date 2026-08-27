import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1902,
  slug: "depth-of-bst-given-insertion-order",
  title: "Depth of BST Given Insertion Order",
  difficulty: "medium",
  url: "https://leetcode.com/problems/depth-of-bst-given-insertion-order/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
