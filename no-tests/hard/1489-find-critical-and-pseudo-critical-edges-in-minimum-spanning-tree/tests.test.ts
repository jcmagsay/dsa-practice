import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1489,
  slug: "find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree",
  title: "Find Critical and Pseudo-Critical Edges in Minimum Spanning Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-critical-and-pseudo-critical-edges-in-minimum-spanning-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
