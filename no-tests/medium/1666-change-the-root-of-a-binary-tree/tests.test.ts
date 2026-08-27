import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1666,
  slug: "change-the-root-of-a-binary-tree",
  title: "Change the Root of a Binary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/change-the-root-of-a-binary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
