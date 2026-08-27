import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1669,
  slug: "merge-in-between-linked-lists",
  title: "Merge In Between Linked Lists",
  difficulty: "medium",
  url: "https://leetcode.com/problems/merge-in-between-linked-lists/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
