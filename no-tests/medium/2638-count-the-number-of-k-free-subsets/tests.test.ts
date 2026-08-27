import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2638,
  slug: "count-the-number-of-k-free-subsets",
  title: "Count the Number of K-Free Subsets",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-the-number-of-k-free-subsets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
