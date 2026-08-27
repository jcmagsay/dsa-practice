import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 442,
  slug: "find-all-duplicates-in-an-array",
  title: "Find All Duplicates in an Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-all-duplicates-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
