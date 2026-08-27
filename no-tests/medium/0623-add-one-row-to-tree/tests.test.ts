import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 623,
  slug: "add-one-row-to-tree",
  title: "Add One Row to Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/add-one-row-to-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
