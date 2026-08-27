import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1382,
  slug: "balance-a-binary-search-tree",
  title: "Balance a Binary Search Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/balance-a-binary-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
