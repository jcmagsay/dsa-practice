import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 778,
  slug: "swim-in-rising-water",
  title: "Swim in Rising Water",
  difficulty: "hard",
  url: "https://leetcode.com/problems/swim-in-rising-water/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
