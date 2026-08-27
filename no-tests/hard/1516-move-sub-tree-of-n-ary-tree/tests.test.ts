import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1516,
  slug: "move-sub-tree-of-n-ary-tree",
  title: "Move Sub-Tree of N-Ary Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/move-sub-tree-of-n-ary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
