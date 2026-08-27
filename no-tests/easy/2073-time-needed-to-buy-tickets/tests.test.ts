import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2073,
  slug: "time-needed-to-buy-tickets",
  title: "Time Needed to Buy Tickets",
  difficulty: "easy",
  url: "https://leetcode.com/problems/time-needed-to-buy-tickets/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
