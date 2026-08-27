import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 214,
  slug: "shortest-palindrome",
  title: "Shortest Palindrome",
  difficulty: "hard",
  url: "https://leetcode.com/problems/shortest-palindrome/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
