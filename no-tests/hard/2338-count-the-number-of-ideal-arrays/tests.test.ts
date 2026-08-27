import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2338,
  slug: "count-the-number-of-ideal-arrays",
  title: "Count the Number of Ideal Arrays",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-the-number-of-ideal-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
