import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 742,
  slug: "closest-leaf-in-a-binary-tree",
  title: "Closest Leaf in a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/closest-leaf-in-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
