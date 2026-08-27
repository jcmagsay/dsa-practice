import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2763,
  slug: "sum-of-imbalance-numbers-of-all-subarrays",
  title: "Sum of Imbalance Numbers of All Subarrays",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
