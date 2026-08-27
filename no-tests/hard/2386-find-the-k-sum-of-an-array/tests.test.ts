import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2386,
  slug: "find-the-k-sum-of-an-array",
  title: "Find the K-Sum of an Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-k-sum-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
