import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1538,
  slug: "guess-the-majority-in-a-hidden-array",
  title: "Guess the Majority in a Hidden Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/guess-the-majority-in-a-hidden-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
