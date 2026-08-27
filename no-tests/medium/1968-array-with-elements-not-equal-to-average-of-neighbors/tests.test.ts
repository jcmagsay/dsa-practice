import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1968,
  slug: "array-with-elements-not-equal-to-average-of-neighbors",
  title: "Array With Elements Not Equal to Average of Neighbors",
  difficulty: "medium",
  url: "https://leetcode.com/problems/array-with-elements-not-equal-to-average-of-neighbors/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
