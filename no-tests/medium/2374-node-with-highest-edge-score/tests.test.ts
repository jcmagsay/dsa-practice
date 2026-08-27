import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2374,
  slug: "node-with-highest-edge-score",
  title: "Node With Highest Edge Score",
  difficulty: "medium",
  url: "https://leetcode.com/problems/node-with-highest-edge-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
