import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2210,
  slug: "count-hills-and-valleys-in-an-array",
  title: "Count Hills and Valleys in an Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-hills-and-valleys-in-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
