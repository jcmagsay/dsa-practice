import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1745,
  slug: "palindrome-partitioning-iv",
  title: "Palindrome Partitioning IV",
  difficulty: "hard",
  url: "https://leetcode.com/problems/palindrome-partitioning-iv/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
