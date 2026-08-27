import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2947,
  slug: "count-beautiful-substrings-i",
  title: "Count Beautiful Substrings I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-beautiful-substrings-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
