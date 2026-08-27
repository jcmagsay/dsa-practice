import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2475,
  slug: "number-of-unequal-triplets-in-array",
  title: "Number of Unequal Triplets in Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-unequal-triplets-in-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
