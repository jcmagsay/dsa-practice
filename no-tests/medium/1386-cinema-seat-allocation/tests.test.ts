import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1386,
  slug: "cinema-seat-allocation",
  title: "Cinema Seat Allocation",
  difficulty: "medium",
  url: "https://leetcode.com/problems/cinema-seat-allocation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
