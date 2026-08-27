import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1583,
  slug: "count-unhappy-friends",
  title: "Count Unhappy Friends",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-unhappy-friends/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
