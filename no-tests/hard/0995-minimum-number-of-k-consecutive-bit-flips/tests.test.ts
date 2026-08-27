import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 995,
  slug: "minimum-number-of-k-consecutive-bit-flips",
  title: "Minimum Number of K Consecutive Bit Flips",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-k-consecutive-bit-flips/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
