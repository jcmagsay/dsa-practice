import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3623,
  slug: "count-number-of-trapezoids-i",
  title: "Count Number of Trapezoids I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-number-of-trapezoids-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
