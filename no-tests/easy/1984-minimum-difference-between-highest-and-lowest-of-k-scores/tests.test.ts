import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1984,
  slug: "minimum-difference-between-highest-and-lowest-of-k-scores",
  title: "Minimum Difference Between Highest and Lowest of K Scores",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-difference-between-highest-and-lowest-of-k-scores/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
