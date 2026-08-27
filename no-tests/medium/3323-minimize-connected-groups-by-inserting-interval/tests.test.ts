import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3323,
  slug: "minimize-connected-groups-by-inserting-interval",
  title: "Minimize Connected Groups by Inserting Interval",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimize-connected-groups-by-inserting-interval/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
