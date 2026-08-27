import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2247,
  slug: "maximum-cost-of-trip-with-k-highways",
  title: "Maximum Cost of Trip With K Highways",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-cost-of-trip-with-k-highways/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
