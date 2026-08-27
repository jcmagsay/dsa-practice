import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3396,
  slug: "minimum-number-of-operations-to-make-elements-in-array-distinct",
  title: "Minimum Number of Operations to Make Elements in Array Distinct",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-make-elements-in-array-distinct/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
