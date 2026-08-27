import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1420,
  slug: "build-array-where-you-can-find-the-maximum-exactly-k-comparisons",
  title: "Build Array Where You Can Find The Maximum Exactly K Comparisons",
  difficulty: "hard",
  url: "https://leetcode.com/problems/build-array-where-you-can-find-the-maximum-exactly-k-comparisons/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
