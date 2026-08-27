import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 977,
  slug: "squares-of-a-sorted-array",
  title: "Squares of a Sorted Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/squares-of-a-sorted-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
