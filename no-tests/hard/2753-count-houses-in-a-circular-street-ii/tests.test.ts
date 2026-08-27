import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2753,
  slug: "count-houses-in-a-circular-street-ii",
  title: "Count Houses in a Circular Street II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-houses-in-a-circular-street-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
