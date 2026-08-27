import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2728,
  slug: "count-houses-in-a-circular-street",
  title: "Count Houses in a Circular Street",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-houses-in-a-circular-street/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
