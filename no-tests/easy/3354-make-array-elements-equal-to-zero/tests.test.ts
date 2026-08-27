import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3354,
  slug: "make-array-elements-equal-to-zero",
  title: "Make Array Elements Equal to Zero",
  difficulty: "easy",
  url: "https://leetcode.com/problems/make-array-elements-equal-to-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
