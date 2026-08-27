import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 395,
  slug: "longest-substring-with-at-least-k-repeating-characters",
  title: "Longest Substring with At Least K Repeating Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
