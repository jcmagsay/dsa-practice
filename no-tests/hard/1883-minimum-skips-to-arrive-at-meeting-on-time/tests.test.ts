import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1883,
  slug: "minimum-skips-to-arrive-at-meeting-on-time",
  title: "Minimum Skips to Arrive at Meeting On Time",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-skips-to-arrive-at-meeting-on-time/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
