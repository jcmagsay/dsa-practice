import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1414,
  slug: "find-the-minimum-number-of-fibonacci-numbers-whose-sum-is-k",
  title: "Find the Minimum Number of Fibonacci Numbers Whose Sum Is K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-minimum-number-of-fibonacci-numbers-whose-sum-is-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
