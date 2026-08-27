import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1044,
  slug: "longest-duplicate-substring",
  title: "Longest Duplicate Substring",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-duplicate-substring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
