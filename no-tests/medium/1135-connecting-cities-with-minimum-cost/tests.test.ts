import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1135,
  slug: "connecting-cities-with-minimum-cost",
  title: "Connecting Cities With Minimum Cost",
  difficulty: "medium",
  url: "https://leetcode.com/problems/connecting-cities-with-minimum-cost/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
