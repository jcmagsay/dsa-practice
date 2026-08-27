import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2486,
  slug: "append-characters-to-string-to-make-subsequence",
  title: "Append Characters to String to Make Subsequence",
  difficulty: "medium",
  url: "https://leetcode.com/problems/append-characters-to-string-to-make-subsequence/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
