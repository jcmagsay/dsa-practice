import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 583,
  slug: "delete-operation-for-two-strings",
  title: "Delete Operation for Two Strings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/delete-operation-for-two-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
