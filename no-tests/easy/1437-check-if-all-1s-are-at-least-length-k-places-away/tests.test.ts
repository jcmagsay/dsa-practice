import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1437,
  slug: "check-if-all-1s-are-at-least-length-k-places-away",
  title: "Check If All 1's Are at Least Length K Places Away",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-all-1s-are-at-least-length-k-places-away/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
