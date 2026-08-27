import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1526,
  slug: "minimum-number-of-increments-on-subarrays-to-form-a-target-array",
  title: "Minimum Number of Increments on Subarrays to Form a Target Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
