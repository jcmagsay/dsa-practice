import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1740,
  slug: "find-distance-in-a-binary-tree",
  title: "Find Distance in a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-distance-in-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
