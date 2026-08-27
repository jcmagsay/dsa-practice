import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1870,
  slug: "minimum-speed-to-arrive-on-time",
  title: "Minimum Speed to Arrive on Time",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-speed-to-arrive-on-time/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
