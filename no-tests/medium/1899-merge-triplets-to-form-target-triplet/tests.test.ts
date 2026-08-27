import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1899,
  slug: "merge-triplets-to-form-target-triplet",
  title: "Merge Triplets to Form Target Triplet",
  difficulty: "medium",
  url: "https://leetcode.com/problems/merge-triplets-to-form-target-triplet/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
