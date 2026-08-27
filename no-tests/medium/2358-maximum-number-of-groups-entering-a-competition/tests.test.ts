import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2358,
  slug: "maximum-number-of-groups-entering-a-competition",
  title: "Maximum Number of Groups Entering a Competition",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-groups-entering-a-competition/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
