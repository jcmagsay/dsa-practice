import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1099,
  slug: "two-sum-less-than-k",
  title: "Two Sum Less Than K",
  difficulty: "easy",
  url: "https://leetcode.com/problems/two-sum-less-than-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
