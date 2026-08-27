import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2512,
  slug: "reward-top-k-students",
  title: "Reward Top K Students",
  difficulty: "medium",
  url: "https://leetcode.com/problems/reward-top-k-students/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
