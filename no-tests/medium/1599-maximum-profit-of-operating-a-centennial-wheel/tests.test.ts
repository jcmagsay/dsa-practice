import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1599,
  slug: "maximum-profit-of-operating-a-centennial-wheel",
  title: "Maximum Profit of Operating a Centennial Wheel",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-profit-of-operating-a-centennial-wheel/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
