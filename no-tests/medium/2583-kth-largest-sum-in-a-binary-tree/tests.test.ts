import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2583,
  slug: "kth-largest-sum-in-a-binary-tree",
  title: "Kth Largest Sum in a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/kth-largest-sum-in-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
