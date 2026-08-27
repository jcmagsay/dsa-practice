import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1325,
  slug: "delete-leaves-with-a-given-value",
  title: "Delete Leaves With a Given Value",
  difficulty: "medium",
  url: "https://leetcode.com/problems/delete-leaves-with-a-given-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
