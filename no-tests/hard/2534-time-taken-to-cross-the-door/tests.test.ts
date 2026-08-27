import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2534,
  slug: "time-taken-to-cross-the-door",
  title: "Time Taken to Cross the Door",
  difficulty: "hard",
  url: "https://leetcode.com/problems/time-taken-to-cross-the-door/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
