import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3034,
  slug: "number-of-subarrays-that-match-a-pattern-i",
  title: "Number of Subarrays That Match a Pattern I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-subarrays-that-match-a-pattern-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
