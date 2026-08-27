import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3010,
  slug: "divide-an-array-into-subarrays-with-minimum-cost-i",
  title: "Divide an Array Into Subarrays With Minimum Cost I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/divide-an-array-into-subarrays-with-minimum-cost-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
