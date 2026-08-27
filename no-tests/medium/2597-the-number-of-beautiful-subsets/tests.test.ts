import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2597,
  slug: "the-number-of-beautiful-subsets",
  title: "The Number of Beautiful Subsets",
  difficulty: "medium",
  url: "https://leetcode.com/problems/the-number-of-beautiful-subsets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
