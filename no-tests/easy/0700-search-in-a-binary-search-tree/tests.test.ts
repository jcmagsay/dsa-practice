import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 700,
  slug: "search-in-a-binary-search-tree",
  title: "Search in a Binary Search Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/search-in-a-binary-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
