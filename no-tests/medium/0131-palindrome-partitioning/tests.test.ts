import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 131,
  slug: "palindrome-partitioning",
  title: "Palindrome Partitioning",
  difficulty: "medium",
  url: "https://leetcode.com/problems/palindrome-partitioning/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
