import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 897,
  slug: "increasing-order-search-tree",
  title: "Increasing Order Search Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/increasing-order-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
