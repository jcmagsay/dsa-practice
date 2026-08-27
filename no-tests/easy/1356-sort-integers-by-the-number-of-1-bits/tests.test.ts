import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1356,
  slug: "sort-integers-by-the-number-of-1-bits",
  title: "Sort Integers by The Number of 1 Bits",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sort-integers-by-the-number-of-1-bits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
