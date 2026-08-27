import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1026,
  slug: "maximum-difference-between-node-and-ancestor",
  title: "Maximum Difference Between Node and Ancestor",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-difference-between-node-and-ancestor/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
