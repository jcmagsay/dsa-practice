import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 365,
  slug: "water-and-jug-problem",
  title: "Water and Jug Problem",
  difficulty: "medium",
  url: "https://leetcode.com/problems/water-and-jug-problem/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
