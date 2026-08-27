import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2015,
  slug: "average-height-of-buildings-in-each-segment",
  title: "Average Height of Buildings in Each Segment",
  difficulty: "medium",
  url: "https://leetcode.com/problems/average-height-of-buildings-in-each-segment/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
