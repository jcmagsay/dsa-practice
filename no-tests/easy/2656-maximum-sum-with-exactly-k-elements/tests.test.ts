import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2656,
  slug: "maximum-sum-with-exactly-k-elements",
  title: "Maximum Sum With Exactly K Elements",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-sum-with-exactly-k-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
