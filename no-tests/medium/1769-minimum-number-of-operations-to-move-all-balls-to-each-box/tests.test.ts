import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1769,
  slug: "minimum-number-of-operations-to-move-all-balls-to-each-box",
  title: "Minimum Number of Operations to Move All Balls to Each Box",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
