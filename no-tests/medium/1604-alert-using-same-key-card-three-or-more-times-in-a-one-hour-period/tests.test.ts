import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1604,
  slug: "alert-using-same-key-card-three-or-more-times-in-a-one-hour-period",
  title: "Alert Using Same Key-Card Three or More Times in a One Hour Period",
  difficulty: "medium",
  url: "https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
