import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2941,
  slug: "maximum-gcd-sum-of-a-subarray",
  title: "Maximum GCD-Sum of a Subarray",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-gcd-sum-of-a-subarray/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
