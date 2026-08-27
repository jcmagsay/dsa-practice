import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 489,
  slug: "robot-room-cleaner",
  title: "Robot Room Cleaner",
  difficulty: "hard",
  url: "https://leetcode.com/problems/robot-room-cleaner/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
