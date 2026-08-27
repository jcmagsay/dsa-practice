import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2276,
  slug: "count-integers-in-intervals",
  title: "Count Integers in Intervals",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-integers-in-intervals/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
