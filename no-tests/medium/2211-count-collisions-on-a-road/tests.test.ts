import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2211,
  slug: "count-collisions-on-a-road",
  title: "Count Collisions on a Road",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-collisions-on-a-road/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
