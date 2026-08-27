import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1976,
  slug: "number-of-ways-to-arrive-at-destination",
  title: "Number of Ways to Arrive at Destination",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
