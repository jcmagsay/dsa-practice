import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 132,
  slug: "palindrome-partitioning-ii",
  title: "Palindrome Partitioning II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/palindrome-partitioning-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
