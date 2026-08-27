import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2058,
  slug: "find-the-minimum-and-maximum-number-of-nodes-between-critical-points",
  title: "Find the Minimum and Maximum Number of Nodes Between Critical Points",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-minimum-and-maximum-number-of-nodes-between-critical-points/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
