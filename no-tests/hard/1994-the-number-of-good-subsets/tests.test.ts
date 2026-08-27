import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1994,
  slug: "the-number-of-good-subsets",
  title: "The Number of Good Subsets",
  difficulty: "hard",
  url: "https://leetcode.com/problems/the-number-of-good-subsets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
