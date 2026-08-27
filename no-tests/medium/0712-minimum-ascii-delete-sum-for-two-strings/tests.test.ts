import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 712,
  slug: "minimum-ascii-delete-sum-for-two-strings",
  title: "Minimum ASCII Delete Sum for Two Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-ascii-delete-sum-for-two-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
