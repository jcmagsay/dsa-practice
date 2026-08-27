import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 871,
  slug: "minimum-number-of-refueling-stops",
  title: "Minimum Number of Refueling Stops",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-number-of-refueling-stops/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
