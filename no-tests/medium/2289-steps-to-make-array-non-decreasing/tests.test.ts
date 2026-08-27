import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2289,
  slug: "steps-to-make-array-non-decreasing",
  title: "Steps to Make Array Non-decreasing",
  difficulty: "medium",
  url: "https://leetcode.com/problems/steps-to-make-array-non-decreasing/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
