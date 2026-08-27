import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2242,
  slug: "maximum-score-of-a-node-sequence",
  title: "Maximum Score of a Node Sequence",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-score-of-a-node-sequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
