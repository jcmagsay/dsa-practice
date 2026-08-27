import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1588,
  slug: "sum-of-all-odd-length-subarrays",
  title: "Sum of All Odd Length Subarrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-all-odd-length-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
