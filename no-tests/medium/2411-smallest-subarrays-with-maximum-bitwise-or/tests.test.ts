import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2411,
  slug: "smallest-subarrays-with-maximum-bitwise-or",
  title: "Smallest Subarrays With Maximum Bitwise OR",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-subarrays-with-maximum-bitwise-or/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
