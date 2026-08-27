import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2908,
  slug: "minimum-sum-of-mountain-triplets-i",
  title: "Minimum Sum of Mountain Triplets I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-sum-of-mountain-triplets-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
