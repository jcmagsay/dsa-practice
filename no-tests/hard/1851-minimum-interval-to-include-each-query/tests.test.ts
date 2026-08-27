import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1851,
  slug: "minimum-interval-to-include-each-query",
  title: "Minimum Interval to Include Each Query",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-interval-to-include-each-query/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
