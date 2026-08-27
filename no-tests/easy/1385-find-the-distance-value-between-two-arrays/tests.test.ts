import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1385,
  slug: "find-the-distance-value-between-two-arrays",
  title: "Find the Distance Value Between Two Arrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-distance-value-between-two-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
