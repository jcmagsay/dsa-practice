import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2767,
  slug: "partition-string-into-minimum-beautiful-substrings",
  title: "Partition String Into Minimum Beautiful Substrings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/partition-string-into-minimum-beautiful-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
