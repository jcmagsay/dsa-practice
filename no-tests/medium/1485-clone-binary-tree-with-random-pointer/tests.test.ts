import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1485,
  slug: "clone-binary-tree-with-random-pointer",
  title: "Clone Binary Tree With Random Pointer",
  difficulty: "medium",
  url: "https://leetcode.com/problems/clone-binary-tree-with-random-pointer/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
