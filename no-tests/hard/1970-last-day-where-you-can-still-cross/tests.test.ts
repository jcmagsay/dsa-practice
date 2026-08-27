import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1970,
  slug: "last-day-where-you-can-still-cross",
  title: "Last Day Where You Can Still Cross",
  difficulty: "hard",
  url: "https://leetcode.com/problems/last-day-where-you-can-still-cross/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
