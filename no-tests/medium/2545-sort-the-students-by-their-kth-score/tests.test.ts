import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2545,
  slug: "sort-the-students-by-their-kth-score",
  title: "Sort the Students by Their Kth Score",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sort-the-students-by-their-kth-score/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
