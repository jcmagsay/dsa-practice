import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2049,
  slug: "count-nodes-with-the-highest-score",
  title: "Count Nodes With the Highest Score",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-nodes-with-the-highest-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
