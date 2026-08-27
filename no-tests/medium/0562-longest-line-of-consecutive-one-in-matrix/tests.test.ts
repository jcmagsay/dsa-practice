import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 562,
  slug: "longest-line-of-consecutive-one-in-matrix",
  title: "Longest Line of Consecutive One in Matrix",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-line-of-consecutive-one-in-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
