import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2465,
  slug: "number-of-distinct-averages",
  title: "Number of Distinct Averages",
  difficulty: "easy",
  url: "https://leetcode.com/problems/number-of-distinct-averages/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
