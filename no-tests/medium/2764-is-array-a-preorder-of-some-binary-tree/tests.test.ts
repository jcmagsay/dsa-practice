import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2764,
  slug: "is-array-a-preorder-of-some-binary-tree",
  title: "Is Array a Preorder of Some ‌Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/is-array-a-preorder-of-some-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
