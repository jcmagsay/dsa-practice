import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 909,
  slug: "snakes-and-ladders",
  title: "Snakes and Ladders",
  difficulty: "medium",
  url: "https://leetcode.com/problems/snakes-and-ladders/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
