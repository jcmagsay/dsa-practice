import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 366,
  slug: "find-leaves-of-binary-tree",
  title: "Find Leaves of Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-leaves-of-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
