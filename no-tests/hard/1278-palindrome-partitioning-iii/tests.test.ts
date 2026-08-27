import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1278,
  slug: "palindrome-partitioning-iii",
  title: "Palindrome Partitioning III",
  difficulty: "hard",
  url: "https://leetcode.com/problems/palindrome-partitioning-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
