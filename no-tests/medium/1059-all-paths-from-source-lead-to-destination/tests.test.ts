import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1059,
  slug: "all-paths-from-source-lead-to-destination",
  title: "All Paths from Source Lead to Destination",
  difficulty: "medium",
  url: "https://leetcode.com/problems/all-paths-from-source-lead-to-destination/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
