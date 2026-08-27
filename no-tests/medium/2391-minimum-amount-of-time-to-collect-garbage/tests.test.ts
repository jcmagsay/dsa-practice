import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2391,
  slug: "minimum-amount-of-time-to-collect-garbage",
  title: "Minimum Amount of Time to Collect Garbage",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-amount-of-time-to-collect-garbage/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
