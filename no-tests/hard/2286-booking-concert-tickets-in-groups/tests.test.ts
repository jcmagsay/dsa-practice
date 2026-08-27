import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2286,
  slug: "booking-concert-tickets-in-groups",
  title: "Booking Concert Tickets in Groups",
  difficulty: "hard",
  url: "https://leetcode.com/problems/booking-concert-tickets-in-groups/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
