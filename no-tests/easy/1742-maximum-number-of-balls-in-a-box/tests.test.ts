import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1742,
  slug: "maximum-number-of-balls-in-a-box",
  title: "Maximum Number of Balls in a Box",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-number-of-balls-in-a-box/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
