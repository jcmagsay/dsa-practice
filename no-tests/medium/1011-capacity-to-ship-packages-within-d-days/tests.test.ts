import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1011,
  slug: "capacity-to-ship-packages-within-d-days",
  title: "Capacity To Ship Packages Within D Days",
  difficulty: "medium",
  url: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
