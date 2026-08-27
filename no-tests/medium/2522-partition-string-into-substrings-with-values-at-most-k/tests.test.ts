import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2522,
  slug: "partition-string-into-substrings-with-values-at-most-k",
  title: "Partition String Into Substrings With Values at Most K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
