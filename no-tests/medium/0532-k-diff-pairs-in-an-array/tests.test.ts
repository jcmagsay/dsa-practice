import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 532,
  slug: "k-diff-pairs-in-an-array",
  title: "K-diff Pairs in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/k-diff-pairs-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
