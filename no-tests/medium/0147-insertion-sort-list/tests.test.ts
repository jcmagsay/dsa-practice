import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 147,
  slug: "insertion-sort-list",
  title: "Insertion Sort List",
  difficulty: "medium",
  url: "https://leetcode.com/problems/insertion-sort-list/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
