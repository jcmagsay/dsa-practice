import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2179,
  slug: "count-good-triplets-in-an-array",
  title: "Count Good Triplets in an Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-good-triplets-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
