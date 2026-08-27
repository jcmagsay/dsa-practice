import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 156,
  slug: "binary-tree-upside-down",
  title: "Binary Tree Upside Down",
  difficulty: "medium",
  url: "https://leetcode.com/problems/binary-tree-upside-down/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
