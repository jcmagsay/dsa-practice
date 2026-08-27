import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2213,
  slug: "longest-substring-of-one-repeating-character",
  title: "Longest Substring of One Repeating Character",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-substring-of-one-repeating-character/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
