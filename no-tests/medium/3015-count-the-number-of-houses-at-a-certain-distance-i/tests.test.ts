import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3015,
  slug: "count-the-number-of-houses-at-a-certain-distance-i",
  title: "Count the Number of Houses at a Certain Distance I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
