import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1109,
  slug: "corporate-flight-bookings",
  title: "Corporate Flight Bookings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/corporate-flight-bookings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
