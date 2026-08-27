import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2509,
  slug: "cycle-length-queries-in-a-tree",
  title: "Cycle Length Queries in a Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/cycle-length-queries-in-a-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
