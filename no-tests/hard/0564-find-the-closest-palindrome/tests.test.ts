import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 564,
  slug: "find-the-closest-palindrome",
  title: "Find the Closest Palindrome",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-closest-palindrome/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
