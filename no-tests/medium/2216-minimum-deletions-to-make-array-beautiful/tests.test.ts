import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2216,
  slug: "minimum-deletions-to-make-array-beautiful",
  title: "Minimum Deletions to Make Array Beautiful",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-deletions-to-make-array-beautiful/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
