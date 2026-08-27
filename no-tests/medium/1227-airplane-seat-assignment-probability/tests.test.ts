import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1227,
  slug: "airplane-seat-assignment-probability",
  title: "Airplane Seat Assignment Probability",
  difficulty: "medium",
  url: "https://leetcode.com/problems/airplane-seat-assignment-probability/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
