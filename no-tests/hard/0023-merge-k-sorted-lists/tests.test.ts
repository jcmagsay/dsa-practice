import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 23,
  slug: "merge-k-sorted-lists",
  title: "Merge k Sorted Lists",
  difficulty: "hard",
  url: "https://leetcode.com/problems/merge-k-sorted-lists/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
