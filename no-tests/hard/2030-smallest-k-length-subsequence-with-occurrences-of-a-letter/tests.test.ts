import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2030,
  slug: "smallest-k-length-subsequence-with-occurrences-of-a-letter",
  title: "Smallest K-Length Subsequence With Occurrences of a Letter",
  difficulty: "hard",
  url: "https://leetcode.com/problems/smallest-k-length-subsequence-with-occurrences-of-a-letter/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
