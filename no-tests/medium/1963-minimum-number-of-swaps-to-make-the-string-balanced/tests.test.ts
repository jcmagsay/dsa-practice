import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1963,
  slug: "minimum-number-of-swaps-to-make-the-string-balanced",
  title: "Minimum Number of Swaps to Make the String Balanced",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-swaps-to-make-the-string-balanced/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
