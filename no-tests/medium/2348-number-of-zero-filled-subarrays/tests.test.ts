import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2348,
  slug: "number-of-zero-filled-subarrays",
  title: "Number of Zero-Filled Subarrays",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-zero-filled-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
