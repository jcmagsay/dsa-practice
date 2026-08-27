import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2217,
  slug: "find-palindrome-with-fixed-length",
  title: "Find Palindrome With Fixed Length",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-palindrome-with-fixed-length/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
