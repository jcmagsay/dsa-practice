import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 538,
  slug: "convert-bst-to-greater-tree",
  title: "Convert BST to Greater Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/convert-bst-to-greater-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
