import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2543,
  slug: "check-if-point-is-reachable",
  title: "Check if Point Is Reachable",
  difficulty: "hard",
  url: "https://leetcode.com/problems/check-if-point-is-reachable/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
