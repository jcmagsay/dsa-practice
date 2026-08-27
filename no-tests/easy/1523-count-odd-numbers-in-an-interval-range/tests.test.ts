import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1523,
  slug: "count-odd-numbers-in-an-interval-range",
  title: "Count Odd Numbers in an Interval Range",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
