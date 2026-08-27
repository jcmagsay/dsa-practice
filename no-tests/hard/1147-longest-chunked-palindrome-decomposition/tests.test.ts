import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1147,
  slug: "longest-chunked-palindrome-decomposition",
  title: "Longest Chunked Palindrome Decomposition",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-chunked-palindrome-decomposition/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
