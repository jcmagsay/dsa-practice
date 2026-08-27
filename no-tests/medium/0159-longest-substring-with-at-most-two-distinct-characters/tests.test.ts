import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 159,
  slug: "longest-substring-with-at-most-two-distinct-characters",
  title: "Longest Substring with At Most Two Distinct Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-substring-with-at-most-two-distinct-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
