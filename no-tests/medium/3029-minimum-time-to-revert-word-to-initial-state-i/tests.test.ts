import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3029,
  slug: "minimum-time-to-revert-word-to-initial-state-i",
  title: "Minimum Time to Revert Word to Initial State I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-time-to-revert-word-to-initial-state-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
