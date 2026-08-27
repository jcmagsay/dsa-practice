import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2111,
  slug: "minimum-operations-to-make-the-array-k-increasing",
  title: "Minimum Operations to Make the Array K-Increasing",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-operations-to-make-the-array-k-increasing/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
