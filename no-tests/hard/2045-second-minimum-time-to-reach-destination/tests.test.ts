import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2045,
  slug: "second-minimum-time-to-reach-destination",
  title: "Second Minimum Time to Reach Destination",
  difficulty: "hard",
  url: "https://leetcode.com/problems/second-minimum-time-to-reach-destination/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
