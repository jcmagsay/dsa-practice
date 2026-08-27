import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2814,
  slug: "minimum-time-takes-to-reach-destination-without-drowning",
  title: "Minimum Time Takes to Reach Destination Without Drowning",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-time-takes-to-reach-destination-without-drowning/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
