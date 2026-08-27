import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 671,
  slug: "second-minimum-node-in-a-binary-tree",
  title: "Second Minimum Node In a Binary Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/second-minimum-node-in-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
