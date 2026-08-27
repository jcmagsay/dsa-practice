import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3476,
  slug: "maximize-profit-from-task-assignment",
  title: "Maximize Profit from Task Assignment",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximize-profit-from-task-assignment/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
