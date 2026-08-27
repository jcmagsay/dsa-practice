import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1973,
  slug: "count-nodes-equal-to-sum-of-descendants",
  title: "Count Nodes Equal to Sum of Descendants",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-nodes-equal-to-sum-of-descendants/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
