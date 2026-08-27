import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1389,
  slug: "create-target-array-in-the-given-order",
  title: "Create Target Array in the Given Order",
  difficulty: "easy",
  url: "https://leetcode.com/problems/create-target-array-in-the-given-order/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
