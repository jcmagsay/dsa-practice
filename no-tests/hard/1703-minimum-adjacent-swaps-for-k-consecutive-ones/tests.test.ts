import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1703,
  slug: "minimum-adjacent-swaps-for-k-consecutive-ones",
  title: "Minimum Adjacent Swaps for K Consecutive Ones",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-adjacent-swaps-for-k-consecutive-ones/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
