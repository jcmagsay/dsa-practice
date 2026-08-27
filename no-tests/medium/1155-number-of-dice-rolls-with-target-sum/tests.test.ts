import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1155,
  slug: "number-of-dice-rolls-with-target-sum",
  title: "Number of Dice Rolls With Target Sum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-dice-rolls-with-target-sum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
