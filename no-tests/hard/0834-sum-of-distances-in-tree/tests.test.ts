import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 834,
  slug: "sum-of-distances-in-tree",
  title: "Sum of Distances in Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/sum-of-distances-in-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
