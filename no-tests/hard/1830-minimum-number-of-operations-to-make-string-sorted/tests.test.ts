import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1830,
  slug: "minimum-number-of-operations-to-make-string-sorted",
  title: "Minimum Number of Operations to Make String Sorted",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-make-string-sorted/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
