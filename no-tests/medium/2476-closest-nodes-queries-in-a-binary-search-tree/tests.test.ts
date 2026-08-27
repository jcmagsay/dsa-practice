import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2476,
  slug: "closest-nodes-queries-in-a-binary-search-tree",
  title: "Closest Nodes Queries in a Binary Search Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/closest-nodes-queries-in-a-binary-search-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
