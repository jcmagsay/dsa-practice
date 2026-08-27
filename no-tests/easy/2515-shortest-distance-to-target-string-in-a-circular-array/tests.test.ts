import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2515,
  slug: "shortest-distance-to-target-string-in-a-circular-array",
  title: "Shortest Distance to Target String in a Circular Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/shortest-distance-to-target-string-in-a-circular-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
