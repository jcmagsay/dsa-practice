import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1467,
  slug: "probability-of-a-two-boxes-having-the-same-number-of-distinct-balls",
  title: "Probability of a Two Boxes Having The Same Number of Distinct Balls",
  difficulty: "hard",
  url: "https://leetcode.com/problems/probability-of-a-two-boxes-having-the-same-number-of-distinct-balls/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
