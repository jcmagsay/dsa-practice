import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 524,
  slug: "longest-word-in-dictionary-through-deleting",
  title: "Longest Word in Dictionary through Deleting",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-word-in-dictionary-through-deleting/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
