import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 331,
  slug: "verify-preorder-serialization-of-a-binary-tree",
  title: "Verify Preorder Serialization of a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/verify-preorder-serialization-of-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
