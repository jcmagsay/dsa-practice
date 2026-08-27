import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1760,
  slug: "minimum-limit-of-balls-in-a-bag",
  title: "Minimum Limit of Balls in a Bag",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
