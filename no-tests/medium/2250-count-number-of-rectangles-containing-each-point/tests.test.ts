import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2250,
  slug: "count-number-of-rectangles-containing-each-point",
  title: "Count Number of Rectangles Containing Each Point",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-number-of-rectangles-containing-each-point/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
