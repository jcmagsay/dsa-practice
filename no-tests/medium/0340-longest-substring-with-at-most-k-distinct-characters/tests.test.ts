import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 340,
  slug: "longest-substring-with-at-most-k-distinct-characters",
  title: "Longest Substring with At Most K Distinct Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
