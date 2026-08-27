import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1184,
  slug: "distance-between-bus-stops",
  title: "Distance Between Bus Stops",
  difficulty: "easy",
  url: "https://leetcode.com/problems/distance-between-bus-stops/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
