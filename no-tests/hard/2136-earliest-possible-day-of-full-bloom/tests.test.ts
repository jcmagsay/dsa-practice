import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2136,
  slug: "earliest-possible-day-of-full-bloom",
  title: "Earliest Possible Day of Full Bloom",
  difficulty: "hard",
  url: "https://leetcode.com/problems/earliest-possible-day-of-full-bloom/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
