import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1576,
  slug: "replace-all-s-to-avoid-consecutive-repeating-characters",
  title: "Replace All ?'s to Avoid Consecutive Repeating Characters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/replace-all-s-to-avoid-consecutive-repeating-characters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
