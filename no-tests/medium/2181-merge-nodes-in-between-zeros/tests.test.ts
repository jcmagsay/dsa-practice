import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2181,
  slug: "merge-nodes-in-between-zeros",
  title: "Merge Nodes in Between Zeros",
  difficulty: "medium",
  url: "https://leetcode.com/problems/merge-nodes-in-between-zeros/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
