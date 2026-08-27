import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1636,
  slug: "sort-array-by-increasing-frequency",
  title: "Sort Array by Increasing Frequency",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sort-array-by-increasing-frequency/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
