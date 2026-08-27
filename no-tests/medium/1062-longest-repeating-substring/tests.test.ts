import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1062,
  slug: "longest-repeating-substring",
  title: "Longest Repeating Substring",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-repeating-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
