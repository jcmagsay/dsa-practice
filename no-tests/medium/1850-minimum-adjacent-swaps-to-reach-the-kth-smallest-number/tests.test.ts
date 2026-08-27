import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1850,
  slug: "minimum-adjacent-swaps-to-reach-the-kth-smallest-number",
  title: "Minimum Adjacent Swaps to Reach the Kth Smallest Number",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-adjacent-swaps-to-reach-the-kth-smallest-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
