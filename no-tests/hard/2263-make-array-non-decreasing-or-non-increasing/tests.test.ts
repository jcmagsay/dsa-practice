import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2263,
  slug: "make-array-non-decreasing-or-non-increasing",
  title: "Make Array Non-decreasing or Non-increasing",
  difficulty: "hard",
  url: "https://leetcode.com/problems/make-array-non-decreasing-or-non-increasing/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
