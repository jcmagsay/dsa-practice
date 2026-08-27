import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 938,
  slug: "range-sum-of-bst",
  title: "Range Sum of BST",
  difficulty: "easy",
  url: "https://leetcode.com/problems/range-sum-of-bst/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
