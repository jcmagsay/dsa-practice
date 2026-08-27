import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1878,
  slug: "get-biggest-three-rhombus-sums-in-a-grid",
  title: "Get Biggest Three Rhombus Sums in a Grid",
  difficulty: "medium",
  url: "https://leetcode.com/problems/get-biggest-three-rhombus-sums-in-a-grid/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
