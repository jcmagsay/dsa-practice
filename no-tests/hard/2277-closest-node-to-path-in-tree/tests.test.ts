import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2277,
  slug: "closest-node-to-path-in-tree",
  title: "Closest Node to Path in Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/closest-node-to-path-in-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
