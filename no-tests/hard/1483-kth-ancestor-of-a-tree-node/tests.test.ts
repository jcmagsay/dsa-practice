import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1483,
  slug: "kth-ancestor-of-a-tree-node",
  title: "Kth Ancestor of a Tree Node",
  difficulty: "hard",
  url: "https://leetcode.com/problems/kth-ancestor-of-a-tree-node/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
