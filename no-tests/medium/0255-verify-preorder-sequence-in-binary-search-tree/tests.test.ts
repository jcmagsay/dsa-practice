import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 255,
  slug: "verify-preorder-sequence-in-binary-search-tree",
  title: "Verify Preorder Sequence in Binary Search Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/verify-preorder-sequence-in-binary-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
