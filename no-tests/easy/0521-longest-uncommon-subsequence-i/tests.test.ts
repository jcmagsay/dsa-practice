import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 521,
  slug: "longest-uncommon-subsequence-i",
  title: "Longest Uncommon Subsequence I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/longest-uncommon-subsequence-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
