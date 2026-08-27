import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2098,
  slug: "subsequence-of-size-k-with-the-largest-even-sum",
  title: "Subsequence of Size K With the Largest Even Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/subsequence-of-size-k-with-the-largest-even-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
