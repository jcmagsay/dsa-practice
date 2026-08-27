import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1713,
  slug: "minimum-operations-to-make-a-subsequence",
  title: "Minimum Operations to Make a Subsequence",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-operations-to-make-a-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
