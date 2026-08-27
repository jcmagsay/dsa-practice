import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1845,
  slug: "seat-reservation-manager",
  title: "Seat Reservation Manager",
  difficulty: "medium",
  url: "https://leetcode.com/problems/seat-reservation-manager/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
