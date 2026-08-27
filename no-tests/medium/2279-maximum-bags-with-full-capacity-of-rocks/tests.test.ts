import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2279,
  slug: "maximum-bags-with-full-capacity-of-rocks",
  title: "Maximum Bags With Full Capacity of Rocks",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
