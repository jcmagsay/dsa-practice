import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3018,
  slug: "maximum-number-of-removal-queries-that-can-be-processed-i",
  title: "Maximum Number of Removal Queries That Can Be Processed I",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-removal-queries-that-can-be-processed-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
