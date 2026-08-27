import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 787,
  slug: "cheapest-flights-within-k-stops",
  title: "Cheapest Flights Within K Stops",
  difficulty: "medium",
  url: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
