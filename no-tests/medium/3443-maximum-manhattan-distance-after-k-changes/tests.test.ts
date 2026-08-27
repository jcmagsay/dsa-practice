import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3443,
  slug: "maximum-manhattan-distance-after-k-changes",
  title: "Maximum Manhattan Distance After K Changes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-manhattan-distance-after-k-changes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
