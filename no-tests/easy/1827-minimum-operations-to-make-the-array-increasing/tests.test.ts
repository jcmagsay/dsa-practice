import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1827,
  slug: "minimum-operations-to-make-the-array-increasing",
  title: "Minimum Operations to Make the Array Increasing",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-operations-to-make-the-array-increasing/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
