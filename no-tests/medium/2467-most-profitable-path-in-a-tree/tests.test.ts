import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2467,
  slug: "most-profitable-path-in-a-tree",
  title: "Most Profitable Path in a Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/most-profitable-path-in-a-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
