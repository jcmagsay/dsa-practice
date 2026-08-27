import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1837,
  slug: "sum-of-digits-in-base-k",
  title: "Sum of Digits in Base K",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-digits-in-base-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
