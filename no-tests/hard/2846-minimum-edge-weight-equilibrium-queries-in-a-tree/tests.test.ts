import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2846,
  slug: "minimum-edge-weight-equilibrium-queries-in-a-tree",
  title: "Minimum Edge Weight Equilibrium Queries in a Tree",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-edge-weight-equilibrium-queries-in-a-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
