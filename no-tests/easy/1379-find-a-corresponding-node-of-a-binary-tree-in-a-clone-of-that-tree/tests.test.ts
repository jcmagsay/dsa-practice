import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1379,
  slug: "find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree",
  title: "Find a Corresponding Node of a Binary Tree in a Clone of That Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-a-corresponding-node-of-a-binary-tree-in-a-clone-of-that-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
