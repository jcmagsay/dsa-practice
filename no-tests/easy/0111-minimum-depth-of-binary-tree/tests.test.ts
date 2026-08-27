import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 111,
  slug: "minimum-depth-of-binary-tree",
  title: "Minimum Depth of Binary Tree",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
