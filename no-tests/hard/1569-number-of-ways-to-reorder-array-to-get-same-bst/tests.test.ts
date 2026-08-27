import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1569,
  slug: "number-of-ways-to-reorder-array-to-get-same-bst",
  title: "Number of Ways to Reorder Array to Get Same BST",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-reorder-array-to-get-same-bst/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
